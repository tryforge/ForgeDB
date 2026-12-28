/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "@tryforge/forgescript"
import { DataBase } from "../../structures"

export default new NativeFunction({
    name: "$subMemberVar",
    version: "3.0.0",
    description: "Subtracts the amount from an existing member variable, returns new value",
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
            name: "member ID",
            description: "The member to update value for",
            rest: false,
            type: ArgType.User,
        },
        {
            name: "guild ID",
            description: "The guild to pull member from",
            rest: false,
            type: ArgType.Guild,
        },
    ],
    output: ArgType.Number,
    async execute(ctx, [name, amount, member, guild]) {
        const id = member?.id ?? ctx.member?.id
        const guildId = guild?.id ?? ctx.guild?.id
        if (!id || !guildId) return this.success()

        const result = await DataBase.updateNumeric(
            ctx,
            { type: "member", name, id, guildId },
            (value) => value - amount
        ).catch(ctx.noop)

        return result === null ? this.stop() : this.success(result)
    },
})