/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "@tryforge/forgescript"
import { DataBase } from "../../structures"

export default new NativeFunction({
    name: "$deleteMemberVar",
    version: "2.0.0",
    description: "Removes a value from a member variable",
    unwrap: true,
    brackets: true,
    args: [
        {
            name: "name",
            description: "The name of the variable from which to remove the value",
            rest: false,
            type: ArgType.String,
            required: true,
        },
        {
            name: "member ID",
            description: "The identifier of the value",
            rest: false,
            type: ArgType.User,
            required: false,
        },
        {
            name: "guild ID",
            description: "The guild to which the member belongs",
            rest: false,
            type: ArgType.Guild,
            required: false,
        },
    ],
    async execute(ctx, [name, member, guild]) {
        const id = member?.id ?? ctx.member?.id
        const guildId = guild?.id ?? ctx.guild?.id
        if (!id || !guildId) return this.success()

        await DataBase.delete({ type: "member", name, id, guildId })
        return this.success()
    },
})
