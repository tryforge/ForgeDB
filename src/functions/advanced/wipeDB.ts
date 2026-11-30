/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { NativeFunction } from "@tryforge/forgescript"
import { DataBase } from "../../structures"

export default new NativeFunction({
    name: "$wipeDB",
    version: "2.0.8",
    description: "Wipes all the data stored in the database including cooldowns",
    aliases: ["$deleteDB", "$clearDB"],
    unwrap: false,
    async execute(_ctx) {
        await DataBase.wipe()
        await DataBase.cdWipe()
        return this.success()
    },
})
