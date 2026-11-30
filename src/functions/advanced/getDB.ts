/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "@tryforge/forgescript"
import { DataBase } from "../../structures"

export default new NativeFunction({
    name: "$getDB",
    version: "1.0.0",
    description: "Returns all stored identifiers in the database",
    aliases: ["$getDataBase", "$getRecords"],
    unwrap: false,
    output: ArgType.Json,
    async execute(_ctx) {
        return this.successJSON(await DataBase.getAll())
    },
})
