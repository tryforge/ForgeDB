/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "@tryforge/forgescript"
import { DataBase } from "../../structures"

export default new NativeFunction({
    name: "$deleteRoleVar",
    version: "2.0.0",
    description: "Deletes a value from a role variable",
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
            name: "role ID",
            description: "The ID of the role",
            rest: false,
            type: ArgType.Role,
            pointer: 2
        },
        {
            name: "guild ID",
            description: "The guild to pull role from",
            rest: false,
            type: ArgType.Guild,
        },
    ],
    async execute(ctx, [name, role, guild]) {
        role ??= ctx.role
        if (role) await DataBase.delete({ type: "role", name, id: role.id, guildId: role.guild.id })
        return this.success()
    },
})
