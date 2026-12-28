/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "@tryforge/forgescript"
import { DataBase } from "../../structures"

export default new NativeFunction({
    name: "$deleteGuildVar",
    version: "2.0.0",
    description: "Removes a value from a guild variable",
    aliases: ["$deleteServerVar"],
    unwrap: true,
    brackets: true,
    args: [
        {
            name: "name",
            description: "The name of the variable",
            rest: false,
            type: ArgType.String,
            required: true,
        },
        {
            name: "guild ID",
            description: "The guild for which to delete the variable value",
            rest: false,
            type: ArgType.String,
            required: false,
        },
    ],
    async execute(ctx, [name, guildId]) {
        const id = guildId || ctx.guild?.id
        if (id) await DataBase.delete({ type: "guild", name, id })
        return this.success()
    },
})
