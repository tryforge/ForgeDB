"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
exports.DataBase = void 0;
const types_1 = require("../types");
const __1 = require("..");
const managers_1 = require("../managers");
require("reflect-metadata");
class DataBase extends managers_1.DataBaseManager {
    emitter;
    database = "forge.db";
    entityManager = {
        sqlite: [types_1.SQLiteRecord, types_1.Cooldown],
        mongodb: [types_1.MongoRecord, types_1.MongoCooldown],
        mysql: [types_1.MySQLRecord, types_1.Cooldown],
        postgres: [types_1.PostgreSQLRecord, types_1.Cooldown],
    };
    static entities;
    db;
    static db;
    static emitter;
    static locks = new Map();
    constructor(emitter, options) {
        super(options ?? { type: "better-sqlite3" });
        this.emitter = emitter;
        this.type = options?.type || "better-sqlite3";
        this.db = this.getDB();
        const entityKey = this.type === "better-sqlite3" ? "sqlite" : this.type;
        const entities = this.entityManager[entityKey];
        DataBase.entities = {
            Record: entities[0],
            Cooldown: entities[1]
        };
    }
    async init() {
        DataBase.emitter = this.emitter;
        DataBase.db = await this.db;
        DataBase.emitter.emit("connect");
    }
    static makeIdentifier(data) {
        const guildPart = "guildId" in data && data.guildId ? `${data.guildId}_` : "";
        return `${data.type}_${data.name}_${guildPart}${data.id}`;
    }
    static _identifierOf(data) {
        return "identifier" in data ? data.identifier : this.makeIdentifier(data);
    }
    static async withLock(key, fn) {
        const previous = this.locks.get(key) ?? Promise.resolve();
        const result = previous.then(fn);
        const tail = result.then(() => { }, () => { });
        this.locks.set(key, tail);
        try {
            return await result;
        }
        finally {
            if (this.locks.get(key) === tail)
                this.locks.delete(key);
        }
    }
    static async write(data, identifier, oldData) {
        const newData = new this.entities.Record();
        newData.identifier = identifier;
        newData.name = data.name;
        newData.id = data.id;
        newData.type = data.type;
        newData.value = data.value;
        if ("guildId" in data && data.guildId)
            newData.guildId = data.guildId;
        const repo = this.db.getRepository(this.entities.Record);
        if (oldData && this.type === "mongodb") {
            await repo.update(oldData, newData);
            this.emitter.emit("variableUpdate", { newData, oldData });
        }
        else {
            await repo.save(newData);
            oldData
                ? this.emitter.emit("variableUpdate", { newData, oldData })
                : this.emitter.emit("variableCreate", { data: newData });
        }
    }
    static async set(data) {
        const identifier = this.makeIdentifier(data);
        await this.withLock(identifier, async () => {
            const oldData = (await this.get({ identifier }));
            await this.write(data, identifier, oldData);
        });
    }
    static async mutate(data, update) {
        const identifier = this.makeIdentifier(data);
        return await this.withLock(identifier, async () => {
            const oldData = (await this.get({ identifier }));
            const value = update(oldData?.value);
            if (value === undefined)
                return;
            await this.write({ ...data, value }, identifier, oldData);
            return value;
        });
    }
    static async updateNumeric(ctx, key, operation) {
        const fallback = (await this.get(key)) ? undefined : await __1.ForgeDB.resolveDefault(ctx, key.name);
        if (fallback === __1.ForgeDB.STOP)
            return null;
        const value = await this.mutate(key, (current) => {
            const base = Number(current ?? fallback ?? 0);
            if (!Number.isFinite(base))
                throw new Error(`Variable value of "${key.name}" is not a number`);
            const result = operation(base);
            if (!Number.isFinite(result))
                throw new Error("Invalid operation result: division by zero or number too large");
            return String(result);
        });
        return Number(value);
    }
    static async get(data) {
        const identifier = this._identifierOf(data);
        return await this.db.getRepository(this.entities.Record).findOneBy({ identifier });
    }
    static async getAll() {
        return await this.db.getRepository(this.entities.Record).find();
    }
    static async find(data) {
        return await this.db.getRepository(this.entities.Record).find({
            where: { ...data }
        });
    }
    static async delete(data) {
        const identifier = this._identifierOf(data);
        const repo = this.db.getRepository(this.entities.Record);
        const oldData = (await repo.findOneBy({ identifier }));
        const result = await repo.delete({ identifier });
        if (oldData)
            this.emitter.emit("variableDelete", { data: oldData });
        return result;
    }
    static async deleteWhere(filter) {
        if (Object.keys(filter).length === 0)
            return null;
        const repo = this.db.getRepository(this.entities.Record);
        const needRows = this.emitter.listenerCount("variableDelete") > 0 || this.type === "mongodb";
        const rows = needRows ? (await repo.find({ where: filter })) : [];
        const result = await repo.delete(filter);
        for (const row of rows)
            this.emitter.emit("variableDelete", { data: row });
        return result.affected ?? rows.length;
    }
    static async wipe() {
        const repo = this.db.getRepository(this.entities.Record);
        const hasListeners = this.emitter.listenerCount("variableDelete") > 0;
        const rows = hasListeners ? (await repo.find()) : [];
        const count = hasListeners ? rows.length : await repo.count();
        await repo.clear();
        for (const row of rows)
            this.emitter.emit("variableDelete", { data: row });
        return count;
    }
    static async cdWipe() {
        return await this.db.getRepository(this.entities.Cooldown).clear();
    }
    static make_cdIdentifier(data) {
        return `${data.name}${data.id ? "_" + data.id : ""}`;
    }
    static async cdAdd(data) {
        const cd = new this.entities.Cooldown();
        cd.identifier = this.make_cdIdentifier(data);
        cd.name = data.name;
        cd.id = data.id;
        cd.startedAt = Date.now();
        cd.duration = data.duration;
        const repo = this.db.getRepository(this.entities.Cooldown);
        const oldCD = await repo.findOneBy({ identifier: cd.identifier });
        if (oldCD && this.type === "mongodb")
            return await repo.update(oldCD, cd);
        else
            return await repo.save(cd);
    }
    static async cdDelete(identifier) {
        return await this.db.getRepository(this.entities.Cooldown).delete({ identifier });
    }
    static async cdClean(predicate) {
        const cooldowns = await this.db.getRepository(this.entities.Cooldown).find();
        for (const cd of cooldowns.filter(predicate))
            await this.cdDelete(cd.identifier);
    }
    static async cdTimeLeft(identifier) {
        const data = await this.db.getRepository(this.entities.Cooldown).findOneBy({ identifier });
        return data ? { ...data, left: Math.max(data.duration - (Date.now() - data.startedAt), 0) } : { left: 0 };
    }
    static async query(query) {
        return await this.db.query(query);
    }
}
exports.DataBase = DataBase;
//# sourceMappingURL=DataBase.js.map