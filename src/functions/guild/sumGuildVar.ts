/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "@tryforge/forgescript"
import { DataBase } from "../../structures"

export default new NativeFunction({
    name: "$sumGuildVar",
    version: "3.0.0",
    description: "Adds the amount to an existing guild variable, returns new value",
    aliases: ["$sumServerVar"],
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
            description: "The amount to add",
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
            (value) => value + amount
        ).catch(ctx.noop)

        return result === null ? this.stop() : this.success(result)
    },
})