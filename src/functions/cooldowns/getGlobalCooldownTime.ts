/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "@tryforge/forgescript"
import { DataBase } from "../../structures"

export default new NativeFunction({
    name: "$getGlobalCooldownTime",
    version: "2.0.0",
    description: "Retrieves current cooldown time in ms for a global",
    output: ArgType.Number,
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "name",
            description: "The name of the global cooldown",
            rest: false,
            type: ArgType.String,
            required: true,
        },
    ],
    async execute(_ctx, [name]) {
        return this.success((await DataBase.cdTimeLeft(DataBase.make_cdIdentifier({ name }))).left)
    },
})
