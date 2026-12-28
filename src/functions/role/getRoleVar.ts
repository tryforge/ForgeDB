/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "@tryforge/forgescript"
import { DataBase } from "../../structures"
import { ForgeDB } from "../.."

export default new NativeFunction({
    name: "$getRoleVar",
    version: "2.0.0",
    description: "Returns a variable's value of a role",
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
        {
            name: "default",
            description: "The default value if the identifier doesn't exist in the variable",
            rest: false,
            type: ArgType.String,
        },
    ],
    output: ArgType.Unknown,
    async execute(ctx, [name, role, _, def]) {
        role ??= ctx.role
        if (!role) return this.success()

        const data = await DataBase.get({
            type: "role",
            name,
            id: role.id,
            guildId: role.guild.id
        }).then((x) => x?.value)

        if (data === null || data === undefined) {
            if (def) return this.successJSON(def)

            const fallback = await ForgeDB.resolveDefault(ctx, name)
            return fallback === ForgeDB.STOP ? this.stop() : this.successJSON(fallback)
        }

        return this.successJSON(data)
    },
})
