import { ForgeClient, ForgeExtension, IExtendedCompilationResult } from "@tryforge/forgescript";
import { TypedEmitter } from "tiny-typed-emitter";
import type { IDBEvents } from "./handlers";
import type { IDataBaseOptions } from "./types";
export declare const ForgeDBEventHandlerName = "ForgeDBEvents";
export type TransformEvents<T> = {
    [P in keyof T]: T[P] extends any[] ? (...args: T[P]) => any : never;
};
export declare class ForgeDB extends ForgeExtension {
    readonly options?: IDataBaseOptions | undefined;
    static defaults?: Record<PropertyKey, IExtendedCompilationResult | unknown>;
    name: string;
    description: string;
    version: string;
    commands: any;
    emitter: TypedEmitter<TransformEvents<IDBEvents>>;
    constructor(options?: IDataBaseOptions | undefined);
    init(client: ForgeClient): void;
    variables(rec: Record<PropertyKey, unknown>): void;
    static variables(rec: Record<PropertyKey, unknown>): void;
    private static compileVariables;
}
export { DataBaseManager } from "./managers";
//# sourceMappingURL=index.d.ts.map