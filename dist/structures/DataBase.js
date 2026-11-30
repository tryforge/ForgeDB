"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
exports.DataBase = void 0;
const types_1 = require("../types");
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
    static async set(data) {
        const identifier = this.makeIdentifier(data);
        const newData = new this.entities.Record();
        newData.identifier = identifier;
        newData.name = data.name;
        newData.id = data.id;
        newData.type = data.type;
        newData.value = data.value;
        if ("guildId" in data && data.guildId)
            newData.guildId = data.guildId;
        const repo = this.db.getRepository(this.entities.Record);
        const oldData = (await repo.findOneBy({ identifier }));
        if (oldData && this.type === "mongodb") {
            this.emitter.emit("variableUpdate", { newData, oldData });
            await repo.update(oldData, newData);
        }
        else {
            oldData
                ? this.emitter.emit("variableUpdate", { newData, oldData })
                : this.emitter.emit("variableCreate", { data: newData });
            await repo.save(newData);
        }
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
        this.emitter.emit("variableDelete", {
            data: (await this.db.getRepository(this.entities.Record).findOneBy({ identifier }))
        });
        return await this.db.getRepository(this.entities.Record).delete({ identifier });
    }
    static async wipe() {
        return await this.db.getRepository(this.entities.Record).clear();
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
        await this.db.getRepository(this.entities.Cooldown).delete({ identifier });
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