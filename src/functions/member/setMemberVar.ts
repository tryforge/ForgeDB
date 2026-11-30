/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "@tryforge/forgescript"
import { DataBase } from "../../structures"

export default new NativeFunction({
    name: "$setMemberVar",
    version: "2.0.0",
    description: "Sets a member's value in a variable",
    unwrap: true,
    args: [
        {
            name: "name",
            description: "The name of the variable",
            rest: false,
            type: ArgType.String,
            required: true,
        },
        {
            name: "value",
            description: "The value to set",
            rest: false,
            required: true,
            type: ArgType.String,
        },
        {
            name: "member ID",
            description: "The ID of the member",
            rest: false,
            type: ArgType.Member,
            required: false,
            pointer: 3
        },
        {
            name: "guild ID",
            description: "The guild ID",
            rest: false,
            type: ArgType.Guild,
            required: false,
        },
    ],
    brackets: true,
    async execute(ctx, [name, value, member, guild]) {
        const id = member?.id ?? ctx.member?.id
        const guildId = guild?.id ?? ctx.guild?.id
        if (!id || !guildId) return this.success()

        await DataBase.set({ type: "member", name, id, value, guildId })
        return this.success()
    },
})
