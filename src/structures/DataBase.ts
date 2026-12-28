/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import type { Context } from "@tryforge/forgescript"
import type { TypedEmitter } from "tiny-typed-emitter"
import type { DataSource } from "typeorm"
import {
    Cooldown,
    IDataBaseOptions,
    MongoCooldown,
    MongoRecord,
    MySQLRecord,
    PostgreSQLRecord,
    type RecordData,
    RecordFilter,
    type RecordIdentifier,
    type RecordKey,
    SQLiteRecord
} from "../types"
import { ForgeDB, type TransformEvents } from ".."
import { DataBaseManager } from "../managers"
import type { IDBEvents } from "../handlers"
import "reflect-metadata"

type AnyRecord = typeof SQLiteRecord | typeof MongoRecord | typeof MySQLRecord | typeof PostgreSQLRecord
type AnyCooldown = typeof Cooldown | typeof MongoCooldown

export class DataBase extends DataBaseManager {
    public database = "forge.db"
    public entityManager = {
        sqlite: [SQLiteRecord, Cooldown],
        mongodb: [MongoRecord, MongoCooldown],
        mysql: [MySQLRecord, Cooldown],
        postgres: [PostgreSQLRecord, Cooldown],
    }

    private static entities: {
        Record: AnyRecord
        Cooldown: AnyCooldown
    }

    private db: Promise<DataSource>
    private static db: DataSource
    private static emitter: TypedEmitter<TransformEvents<IDBEvents>>

    private static locks = new Map<string, Promise<void>>()

    constructor(
        private emitter: TypedEmitter<TransformEvents<IDBEvents>>,
        options?: IDataBaseOptions
    ) {
        super(options ?? { type: "better-sqlite3" })
        this.type = options?.type || "better-sqlite3"
        this.db = this.getDB()

        const entityKey = this.type === "better-sqlite3" ? "sqlite" : this.type
        const entities = this.entityManager[entityKey]

        DataBase.entities = {
            Record: entities[0] as AnyRecord,
            Cooldown: entities[1] as AnyCooldown
        }
    }

    public async init() {
        DataBase.emitter = this.emitter
        DataBase.db = await this.db
        DataBase.emitter.emit("connect")
    }

    public static makeIdentifier(data: RecordKey) {
        const guildPart = "guildId" in data && data.guildId ? `${data.guildId}_` : ""
        return `${data.type}_${data.name}_${guildPart}${data.id}`
    }

    private static _identifierOf(data: RecordKey | RecordIdentifier) {
        return "identifier" in data ? data.identifier : this.makeIdentifier(data)
    }

    private static async withLock<T>(key: string, fn: () => Promise<T>): Promise<T> {
        const previous = this.locks.get(key) ?? Promise.resolve()
        const result = previous.then(fn)
        const tail = result.then(() => { }, () => { })
        this.locks.set(key, tail)
        try {
            return await result
        } finally {
            if (this.locks.get(key) === tail) this.locks.delete(key)
        }
    }

    private static async write(data: RecordData, identifier: string, oldData: SQLiteRecord | null) {
        const newData = new this.entities.Record()
        newData.identifier = identifier
        newData.name = data.name
        newData.id = data.id!
        newData.type = data.type
        newData.value = data.value
        if ("guildId" in data && data.guildId)
            newData.guildId = data.guildId

        const repo = this.db.getRepository(this.entities.Record)

        if (oldData && this.type === "mongodb") {
            await repo.update(oldData, newData)
            this.emitter.emit("variableUpdate", { newData, oldData })
        } else {
            await repo.save(newData)
            oldData
                ? this.emitter.emit("variableUpdate", { newData, oldData })
                : this.emitter.emit("variableCreate", { data: newData })
        }
    }

    public static async set(data: RecordData) {
        const identifier = this.makeIdentifier(data)
        await this.withLock(identifier, async () => {
            const oldData = (await this.get({ identifier })) as SQLiteRecord | null
            await this.write(data, identifier, oldData)
        })
    }

    public static async mutate(data: RecordKey, update: (current: string | undefined) => string | undefined) {
        const identifier = this.makeIdentifier(data)
        return await this.withLock(identifier, async () => {
            const oldData = (await this.get({ identifier })) as SQLiteRecord | null
            const value = update(oldData?.value)
            if (value === undefined) return
            await this.write({ ...data, value } as RecordData, identifier, oldData)
            return value
        })
    }

    public static async updateNumeric(ctx: Context, key: RecordKey, operation: (current: number) => number) {
        const fallback = (await this.get(key)) ? undefined : await ForgeDB.resolveDefault(ctx, key.name)
        if (fallback === ForgeDB.STOP) return null

        const value = await this.mutate(key, (current) => {
            const base = Number(current ?? fallback ?? 0)
            if (!Number.isFinite(base))
                throw new Error(`Variable value of "${key.name}" is not a number`)

            const result = operation(base)
            if (!Number.isFinite(result))
                throw new Error("Invalid operation result: division by zero or number too large")

            return String(result)
        })
        return Number(value)
    }

    public static async get(data: RecordKey | RecordIdentifier) {
        const identifier = this._identifierOf(data)
        return await this.db.getRepository(this.entities.Record).findOneBy({ identifier })
    }

    public static async getAll() {
        return await this.db.getRepository(this.entities.Record).find()
    }

    public static async find(data?: RecordFilter) {
        return await this.db.getRepository(this.entities.Record).find({
            where: { ...data }
        })
    }

    public static async delete(data: RecordKey | RecordIdentifier) {
        const identifier = this._identifierOf(data)
        const repo = this.db.getRepository(this.entities.Record)
        const oldData = (await repo.findOneBy({ identifier })) as SQLiteRecord | null

        const result = await repo.delete({ identifier })
        if (oldData) this.emitter.emit("variableDelete", { data: oldData })
        return result
    }

    public static async deleteWhere(filter: RecordFilter) {
        if (Object.keys(filter).length === 0) return null

        const repo = this.db.getRepository(this.entities.Record)

        const needRows = this.emitter.listenerCount("variableDelete") > 0 || this.type === "mongodb"
        const rows = needRows ? ((await repo.find({ where: filter })) as SQLiteRecord[]) : []

        const result = await repo.delete(filter)
        for (const row of rows) this.emitter.emit("variableDelete", { data: row })
        return result.affected ?? rows.length
    }

    public static async wipe(): Promise<number> {
        const repo = this.db.getRepository(this.entities.Record)
        const hasListeners = this.emitter.listenerCount("variableDelete") > 0

        const rows = hasListeners ? ((await repo.find()) as SQLiteRecord[]) : []
        const count = hasListeners ? rows.length : await repo.count()

        await repo.clear()
        for (const row of rows) this.emitter.emit("variableDelete", { data: row })
        return count
    }

    public static async cdWipe() {
        return await this.db.getRepository(this.entities.Cooldown).clear()
    }

    public static make_cdIdentifier(data: { name?: string; id?: string }) {
        return `${data.name}${data.id ? "_" + data.id : ""}`
    }

    public static async cdAdd(data: { name: string; id?: string; duration: number }) {
        const cd = new this.entities.Cooldown()
        cd.identifier = this.make_cdIdentifier(data)
        cd.name = data.name
        cd.id = data.id
        cd.startedAt = Date.now()
        cd.duration = data.duration

        const repo = this.db.getRepository(this.entities.Cooldown)
        const oldCD = await repo.findOneBy({ identifier: cd.identifier })

        if (oldCD && this.type === "mongodb") return await repo.update(oldCD, cd)
        else return await repo.save(cd)
    }

    public static async cdDelete(identifier: string) {
        return await this.db.getRepository(this.entities.Cooldown).delete({ identifier })
    }

    public static async cdClean(predicate: (cd: Cooldown) => boolean) {
        const cooldowns = await this.db.getRepository(this.entities.Cooldown).find()
        for (const cd of cooldowns.filter(predicate)) await this.cdDelete(cd.identifier)
    }

    public static async cdTimeLeft(identifier: string) {
        const data = await this.db.getRepository(this.entities.Cooldown).findOneBy({ identifier })
        return data ? { ...data, left: Math.max(data.duration - (Date.now() - data.startedAt), 0) } : { left: 0 }
    }

    public static async query(query: string) {
        return await this.db.query(query)
    }
}