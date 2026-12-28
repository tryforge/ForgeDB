import { type FindOptionsWhere } from "typeorm";
import type { IRunnable, IStates, Sendable } from "@tryforge/forgescript";
import type { IDBEvents } from "./handlers/DBEventHandler";
export declare const DefaultAutoCleanTargets: readonly ["guildDelete", "channelDelete", "threadDelete", "roleDelete", "messageDelete"];
export type AutoCleanTarget = (typeof DefaultAutoCleanTargets)[number] | "memberRemove";
export type IDataBaseOptions = ({
    type: "mysql" | "postgres";
    url?: string;
    host?: string;
    port?: number;
    username?: string;
    password?: string;
    database?: string;
} | {
    type: "mongodb";
    url: string;
} | {
    type: "better-sqlite3";
    folder?: string;
}) & {
    events?: Array<keyof IDBEvents>;
    autoClean?: AutoCleanTarget[] | boolean;
};
export type BaseData = {
    name: string;
    id: string;
};
export type GlobalData = {
    type: "custom";
    name: string;
    id?: undefined;
};
export type ChannelData = BaseData & {
    type: "channel";
    guildId?: string;
};
export type GuildData = BaseData & {
    type: "member" | "role";
    guildId: string;
};
export type NonGuildData = BaseData & {
    type: "user" | "message" | "guild" | "old";
};
export type RecordType = "user" | "channel" | "role" | "message" | "member" | "custom" | "guild" | "old";
export type RecordKey = GlobalData | ChannelData | GuildData | NonGuildData;
export type RecordIdentifier = {
    identifier: string;
};
export type RecordData = RecordKey & {
    value: string;
};
export type RecordFilter = FindOptionsWhere<SQLiteRecord>;
export declare enum RecordProperty {
    identifier = "identifier",
    name = "name",
    id = "id",
    type = "type",
    value = "value",
    guildId = "guildId"
}
export declare enum SortType {
    asc = 0,
    desc = 1
}
export declare enum VariableType {
    user = 0,
    channel = 1,
    role = 2,
    message = 3,
    member = 4,
    custom = 5,
    guild = 6
}
export type ErrorData = {
    source: string;
    error: Error;
};
export type ExtendedSendable = Sendable | SQLiteRecord;
export interface IExtendedStates extends IStates {
    cooldownData: Cooldown;
    recordData: SQLiteRecord;
    errorData: ErrorData;
}
export type ExtendedStates = {
    [K in keyof IExtendedStates]?: {
        old?: IExtendedStates[K] | null;
        new?: IExtendedStates[K] | null;
    };
};
export interface IExtendedRunnable extends IRunnable {
    obj: ExtendedSendable;
    states?: ExtendedStates;
}
export declare class MySQLRecord {
    identifier: string;
    name: string;
    id: string;
    type: RecordType;
    value: string;
    guildId?: string;
}
export declare class PostgreSQLRecord {
    identifier: string;
    name: string;
    id: string;
    type: RecordType;
    value: string;
    guildId?: string;
}
export declare class SQLiteRecord {
    identifier: string;
    name: string;
    id: string;
    type: RecordType;
    value: string;
    guildId?: string;
}
export declare class Cooldown {
    identifier: string;
    name: string;
    id?: string;
    startedAt: number;
    duration: number;
}
export type CooldownData = {
    identifier?: string;
    name?: string;
    id?: string;
    startedAt?: number;
    duration?: number;
};
export declare class MongoRecord extends SQLiteRecord {
    mongoId?: string;
}
export declare class MongoCooldown extends Cooldown {
    mongoId?: string;
}
//# sourceMappingURL=types.d.ts.map