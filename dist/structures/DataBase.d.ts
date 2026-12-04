import { Cooldown, IDataBaseOptions, MongoCooldown, MongoRecord, MySQLRecord, PostgreSQLRecord, type RecordData, RecordFilter, type RecordIdentifier, type RecordKey, SQLiteRecord } from "../types";
import { DataBaseManager } from "../managers";
import type { IDBEvents } from "../handlers";
import type { TransformEvents } from "..";
import type { TypedEmitter } from "tiny-typed-emitter";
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
    constructor(emitter: TypedEmitter<TransformEvents<IDBEvents>>, options?: IDataBaseOptions);
    init(): Promise<void>;
    static makeIdentifier(data: RecordKey): string;
    private static _identifierOf;
    static set(data: RecordData): Promise<void>;
    static get(data: RecordKey | RecordIdentifier): Promise<SQLiteRecord | null>;
    static getAll(): Promise<SQLiteRecord[]>;
    static find(data?: RecordFilter): Promise<SQLiteRecord[]>;
    static delete(data: RecordKey | RecordIdentifier): Promise<import("typeorm").DeleteResult>;
    static wipe(): Promise<void>;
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
    static cdDelete(identifier: string): Promise<void>;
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