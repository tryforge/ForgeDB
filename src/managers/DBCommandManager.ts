/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { BaseCommandManager } from "@tryforge/forgescript"
import { IDBEvents } from "../handlers/DBEventHandler"
import { ForgeDBEventHandlerName } from ".."

export class DBCommandManager extends BaseCommandManager<keyof IDBEvents> {
    handlerName = ForgeDBEventHandlerName
}
