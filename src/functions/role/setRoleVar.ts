/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "@tryforge/forgescript"
import { DataBase } from "../../structures"

export default new NativeFunction({
    name: "$setRoleVar",
    version: "2.0.0",
    description: "Sets a role's value in a variable",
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
            name: "role ID",
            description: "The role to set value for",
            rest: false,
            type: ArgType.Role,
            pointer: 3
        },
        {
            name: "guild ID",
            description: "The guild to pull role from",
            rest: false,
            type: ArgType.Guild,
        },
    ],
    async execute(ctx, [name, value, role]) {
        role ??= ctx.role
        if (role) await DataBase.set({ type: "role", name, id: role.id, value, guildId: role.guild.id })
        return this.success()
    },
})
