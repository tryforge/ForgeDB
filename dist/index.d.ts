import { ForgeClient, ForgeExtension, type Context, type IExtendedCompilationResult } from "@tryforge/forgescript";
import { TypedEmitter } from "tiny-typed-emitter";
import { DataBase } from "./structures";
import { DBCommandManager } from "./managers";
import { type IDBEvents } from "./handlers";
import type { ExtendedStates, IDataBaseOptions } from "./types";
export declare const ForgeDBEventHandlerName = "ForgeDBEvents";
export type TransformEvents<T> = {
    [P in keyof T]: T[P] extends any[] ? (...args: T[P]) => any : never;
};
export declare class ForgeDB extends ForgeExtension {
    readonly options?: IDataBaseOptions | undefined;
    name: string;
    description: string;
    version: string;
    static readonly STOP: unique symbol;
    static defaults?: Record<PropertyKey, IExtendedCompilationResult | unknown>;
    commands: DBCommandManager;
    emitter: TypedEmitter<TransformEvents<IDBEvents>>;
    constructor(options?: IDataBaseOptions | undefined);
    init(client: ForgeClient): void;
    variables(rec: Record<PropertyKey, unknown>): void;
    static variables(rec: Record<PropertyKey, unknown>): void;
    private static compileVariables;
    static resolveDefault(ctx: Context, name: string): Promise<unknown>;
}
declare module "@tryforge/forgescript" {
    interface ForgeClient {
        db: typeof DataBase;
    }
    interface Context {
        extendedStates?: ExtendedStates;
    }
}
export { DataBaseManager } from "./managers";
//# sourceMappingURL=index.d.ts.map