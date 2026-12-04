/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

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
import { DataBaseManager } from "../managers"
import type { IDBEvents } from "../handlers"
import type { TransformEvents } from ".."
import type { TypedEmitter } from "tiny-typed-emitter"
import type { DataSource } from "typeorm"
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

    public static async set(data: RecordData) {
        const identifier = this.makeIdentifier(data)
        const newData = new this.entities.Record()
        newData.identifier = identifier
        newData.name = data.name
        newData.id = data.id!
        newData.type = data.type
        newData.value = data.value
        if ("guildId" in data && data.guildId)
            newData.guildId = data.guildId

        const repo = this.db.getRepository(this.entities.Record)
        const oldData = (await repo.findOneBy({ identifier })) as SQLiteRecord

        if (oldData && this.type === "mongodb") {
            this.emitter.emit("variableUpdate", { newData, oldData })
            await repo.update(oldData, newData)
        } else {
            oldData
                ? this.emitter.emit("variableUpdate", { newData, oldData })
                : this.emitter.emit("variableCreate", { data: newData })
            await repo.save(newData)
        }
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
        this.emitter.emit("variableDelete", {
            data: (await this.db.getRepository(this.entities.Record).findOneBy({ identifier })) as SQLiteRecord
        })
        return await this.db.getRepository(this.entities.Record).delete({ identifier })
    }

    public static async wipe() {
        return await this.db.getRepository(this.entities.Record).clear()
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
        await this.db.getRepository(this.entities.Cooldown).delete({ identifier })
    }

    public static async cdTimeLeft(identifier: string) {
        const data = await this.db.getRepository(this.entities.Cooldown).findOneBy({ identifier })
        return data ? { ...data, left: Math.max(data.duration - (Date.now() - data.startedAt), 0) } : { left: 0 }
    }

    public static async query(query: string) {
        return await this.db.query(query)
    }
}
