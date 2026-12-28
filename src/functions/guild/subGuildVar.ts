/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "@tryforge/forgescript"
import { DataBase } from "../../structures"

export default new NativeFunction({
    name: "$subGuildVar",
    version: "3.0.0",
    description: "Subtracts the amount from an existing guild variable, returns new value",
    aliases: ["$subServerVar"],
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "name",
            description: "The name of the variable",
            required: true,
            rest: false,
            type: ArgType.String,
        },
        {
            name: "amount",
            description: "The amount to subtract",
            required: true,
            rest: false,
            type: ArgType.Number,
        },
        {
            name: "guild ID",
            description: "The guild to update value for",
            rest: false,
            type: ArgType.String,
        },
    ],
    output: ArgType.Number,
    async execute(ctx, [name, amount, guildId]) {
        const id = guildId || ctx.guild?.id
        if (!id) return this.success()

        const result = await DataBase.updateNumeric(
            ctx,
            { type: "guild", name, id },
            (value) => value - amount
        ).catch(ctx.noop)

        return result === null ? this.stop() : this.success(result)
    },
})