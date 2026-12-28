/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { Entity, Column, PrimaryColumn, ObjectIdColumn, type FindOptionsWhere, Index } from "typeorm"
import type { IRunnable, IStates, Sendable } from "@tryforge/forgescript"
import type { IDBEvents } from "./handlers/DBEventHandler"

export const DefaultAutoCleanTargets = [
    "guildDelete",
    "channelDelete",
    "threadDelete",
    "roleDelete",
    "messageDelete",
] as const

export type AutoCleanTarget = (typeof DefaultAutoCleanTargets)[number] | "memberRemove"

export type IDataBaseOptions = (
    | {
        type: "mysql" | "postgres"
        url?: string
        host?: string
        port?: number
        username?: string
        password?: string
        database?: string
    }
    | {
        type: "mongodb"
        url: string
    }
    | {
        type: "better-sqlite3"
        folder?: string
    }
) & {
    events?: Array<keyof IDBEvents>
    autoClean?: AutoCleanTarget[] | boolean
}

export type BaseData = {
    name: string
    id: string
}

export type GlobalData = {
    type: "custom"
    name: string
    id?: undefined
}
export type ChannelData = BaseData & {
    type: "channel"
    guildId?: string
}
export type GuildData = BaseData & {
    type: "member" | "role"
    guildId: string
}
export type NonGuildData = BaseData & {
    type: "user" | "message" | "guild" | "old"
}

export type RecordType = "user" | "channel" | "role" | "message" | "member" | "custom" | "guild" | "old"
export type RecordKey = GlobalData | ChannelData | GuildData | NonGuildData
export type RecordIdentifier = { identifier: string }
export type RecordData = RecordKey & { value: string }
export type RecordFilter = FindOptionsWhere<SQLiteRecord>

export enum RecordProperty {
    identifier = "identifier",
    name = "name",
    id = "id",
    type = "type",
    value = "value",
    guildId = "guildId"
}

export enum SortType {
    asc,
    desc,
}

export enum VariableType {
    user,
    channel,
    role,
    message,
    member,
    custom,
    guild,
}

export type ErrorData = {
    source: string
    error: Error
}

export type ExtendedSendable = Sendable | SQLiteRecord

export interface IExtendedStates extends IStates {
    cooldownData: Cooldown
    recordData: SQLiteRecord
    errorData: ErrorData
}

export type ExtendedStates = {
    [K in keyof IExtendedStates]?: {
        old?: IExtendedStates[K] | null
        new?: IExtendedStates[K] | null
    }
}

export interface IExtendedRunnable extends IRunnable {
    obj: ExtendedSendable
    states?: ExtendedStates
}

@Index(["type", "name", "guildId"])
@Entity("record")
export class MySQLRecord {
    @PrimaryColumn()
    identifier!: string

    @Column()
    name!: string

    @Column({ nullable: true })
    id!: string

    @Column()
    type!: RecordType

    @Column("longtext")
    value!: string

    @Column({ nullable: true })
    guildId?: string
}

@Index(["type", "name", "guildId"])
@Entity("record")
export class PostgreSQLRecord {
    @PrimaryColumn()
    identifier!: string

    @Column()
    name!: string

    @Column({ nullable: true })
    id!: string

    @Column()
    type!: RecordType

    @Column("text")
    value!: string

    @Column({ nullable: true })
    guildId?: string
}

@Index(["type", "name", "guildId"])
@Entity("record")
export class SQLiteRecord {
    @PrimaryColumn()
    identifier!: string

    @Column()
    name!: string

    @Column({ nullable: true })
    id!: string

    @Column()
    type!: RecordType

    @Column()
    value!: string

    @Column({ nullable: true })
    guildId?: string
}

@Entity()
export class Cooldown {
    @PrimaryColumn()
    identifier!: string

    @Column()
    name!: string

    @Column({ nullable: true })
    id?: string

    @Column()
    startedAt!: number

    @Column()
    duration!: number
}

export type CooldownData = {
    identifier?: string
    name?: string
    id?: string
    startedAt?: number
    duration?: number
}

@Entity()
export class MongoRecord extends SQLiteRecord {
    @ObjectIdColumn()
    mongoId?: string
}

@Entity()
export class MongoCooldown extends Cooldown {
    @ObjectIdColumn()
    mongoId?: string
}
