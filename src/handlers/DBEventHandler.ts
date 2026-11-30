/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { BaseEventHandler, type ForgeClient } from "@tryforge/forgescript"
import type { SQLiteRecord } from "../types"
import { ForgeDB } from ".."

export interface IDBEvents {
    connect: []
    variableCreate: [
        {
            data: SQLiteRecord | null
        },
    ]
    variableDelete: [
        {
            data: SQLiteRecord | null
        },
    ]
    variableUpdate: [
        {
            newData: SQLiteRecord | null
            oldData: SQLiteRecord | null
        },
    ]
}

export class DBEventHandler<T extends keyof IDBEvents> extends BaseEventHandler<IDBEvents, T> {
    register(client: ForgeClient): void {
        //@ts-ignore
        client.getExtension(ForgeDB, true)["emitter"].on(this.name, this.listener.bind(client))
    }
}
