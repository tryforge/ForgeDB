import type { Context } from "@tryforge/forgescript";
import type { TypedEmitter } from "tiny-typed-emitter";
import { Cooldown, IDataBaseOptions, MongoCooldown, MongoRecord, MySQLRecord, PostgreSQLRecord, type RecordData, RecordFilter, type RecordIdentifier, type RecordKey, SQLiteRecord } from "../types";
import { type TransformEvents } from "..";
import { DataBaseManager } from "../managers";
import type { IDBEvents } from "../handlers";
import "reflect-metadata";
export declare class DataBase extends DataBaseManager {
    private emitter;
    database: string;
    entityManager: {
        sqlite: (typeof SQLiteRecord | typeof Cooldown)[];
        mongodb: (typeof MongoRecord | typeof MongoCooldown)[];
        mysql: (typeof MySQLRecord | typeof Cooldown)[];
        postgres: (typeof PostgreSQLRecord | typeof Cooldown)[];
    };
    private static entities;
    private db;
    private static db;
    private static emitter;
    private static locks;
    constructor(emitter: TypedEmitter<TransformEvents<IDBEvents>>, options?: IDataBaseOptions);
    init(): Promise<void>;
    static makeIdentifier(data: RecordKey): string;
    private static _identifierOf;
    private static withLock;
    private static write;
    static set(data: RecordData): Promise<void>;
    static mutate(data: RecordKey, update: (current: string | undefined) => string | undefined): Promise<string | undefined>;
    static updateNumeric(ctx: Context, key: RecordKey, operation: (current: number) => number): Promise<number | null>;
    static get(data: RecordKey | RecordIdentifier): Promise<SQLiteRecord | null>;
    static getAll(): Promise<SQLiteRecord[]>;
    static find(data?: RecordFilter): Promise<SQLiteRecord[]>;
    static delete(data: RecordKey | RecordIdentifier): Promise<import("typeorm").DeleteResult>;
    static deleteWhere(filter: RecordFilter): Promise<number | null>;
    static wipe(): Promise<number>;
    static cdWipe(): Promise<void>;
    static make_cdIdentifier(data: {
        name?: string;
        id?: string;
    }): string;
    static cdAdd(data: {
        name: string;
        id?: string;
        duration: number;
    }): Promise<Cooldown | import("typeorm").UpdateResult>;
    static cdDelete(identifier: string): Promise<import("typeorm").DeleteResult>;
    static cdClean(predicate: (cd: Cooldown) => boolean): Promise<void>;
    static cdTimeLeft(identifier: string): Promise<{
        left: number;
        identifier: string;
        name: string;
        id?: string;
        startedAt: number;
        duration: number;
    } | {
        left: number;
    }>;
    static query(query: string): Promise<any>;
}
//# sourceMappingURL=DataBase.d.ts.map