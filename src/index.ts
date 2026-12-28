/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import {
    Compiler,
    EventManager,
    ForgeClient,
    ForgeExtension,
    Interpreter,
    type Context,
    type IExtendedCompilationResult
} from "@tryforge/forgescript"
import { TypedEmitter } from "tiny-typed-emitter"
import { DataBase } from "./structures"
import { DBCommandManager } from "./managers"
import { DBAutoCleanHandler, type IDBEvents } from "./handlers"
import type { ExtendedStates, IDataBaseOptions } from "./types"
import { version } from "../package.json"

export const ForgeDBEventHandlerName = "ForgeDBEvents"

export type TransformEvents<T> = {
    [P in keyof T]: T[P] extends any[] ? (...args: T[P]) => any : never
}

export class ForgeDB extends ForgeExtension {
    name = "forge.db"
    description = "A fast and reliable database extension for ForgeScript."
    version = version

    public static readonly STOP = Symbol("stop")
    public static defaults?: Record<PropertyKey, IExtendedCompilationResult | unknown>

    public commands!: DBCommandManager
    public emitter = new TypedEmitter<TransformEvents<IDBEvents>>()

    public constructor(public readonly options?: IDataBaseOptions) {
        super()
    }

    init(client: ForgeClient) {
        this.commands = new DBCommandManager(client)

        EventManager.load(ForgeDBEventHandlerName, __dirname + "/events")
        this.load(__dirname + "/functions")

        new DataBase(this.emitter, this.options).init()
        client.db = DataBase

        new DBAutoCleanHandler(client, this.options?.autoClean)

        if (this.options?.events?.length)
            client.events.load(ForgeDBEventHandlerName, this.options.events)
    }

    public variables(rec: Record<PropertyKey, unknown>) {
        ForgeDB.variables(rec)
    }

    public static variables(rec: Record<PropertyKey, unknown>) {
        ForgeDB.defaults = ForgeDB.compileVariables(rec)
    }

    private static compileVariables(rec: Record<PropertyKey, unknown>) {
        const obj = {} as Record<PropertyKey, IExtendedCompilationResult | unknown>
        for (const [key, value] of Object.entries(rec)) {
            if (typeof value === "string") {
                obj[key] = Compiler.compile(value)
            } else {
                obj[key] = value
            }
        }
        return obj
    }

    public static async resolveDefault(ctx: Context, name: string) {
        if (!ForgeDB.defaults || !(name in ForgeDB.defaults)) return undefined

        const def = ForgeDB.defaults[name]
        if (typeof def !== "object" || def === null || !("functions" in def)) return def

        const result = await Interpreter.run(
            ctx.clone({
                data: def as IExtendedCompilationResult,
                allowTopLevelReturn: true,
                doNotSend: true,
                redirectErrorsToConsole: true,
            })
        )
        return result === null ? ForgeDB.STOP : result
    }
}

declare module "@tryforge/forgescript" {
    interface ForgeClient {
        db: typeof DataBase
    }
    interface Context {
        extendedStates?: ExtendedStates
    }
}

export { DataBaseManager } from "./managers"