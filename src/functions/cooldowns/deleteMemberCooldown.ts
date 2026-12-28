/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "@tryforge/forgescript"
import { DataBase } from "../../structures"

export default new NativeFunction({
    name: "$deleteMemberCooldown",
    version: "2.0.0",
    description: "Deletes an existing member cooldown",
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "name",
            description: "The name of the member cooldown",
            rest: false,
            type: ArgType.String,
            required: true,
        },
        {
            name: "member ID",
            description: "The member to delete the cooldown from",
            rest: false,
            type: ArgType.User,
            required: false,
        },
        {
            name: "guild ID",
            description: "The guild of the identifier",
            rest: false,
            type: ArgType.Guild,
            required: false,
        },
    ],
    async execute(ctx, [name, member, guild]) {
        await DataBase.cdDelete(DataBase.make_cdIdentifier({
            name: `${name}-${guild?.id ?? ctx.guild?.id}`,
            id: member?.id ?? ctx.member?.id
        }))
        return this.success()
    },
})
