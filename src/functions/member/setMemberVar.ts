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
    brackets: true,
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
            description: "The member to set value for",
            rest: false,
            type: ArgType.Member,
            pointer: 3
        },
        {
            name: "guild ID",
            description: "The guild to pull member from",
            rest: false,
            type: ArgType.Guild,
        },
    ],
    async execute(ctx, [name, value, member]) {
        member ??= ctx.member
        if (member) await DataBase.set({ type: "member", name, id: member.id, value, guildId: member.guild.id })
        return this.success()
    },
})
