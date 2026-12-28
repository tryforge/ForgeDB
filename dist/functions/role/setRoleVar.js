"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const forgescript_1 = require("@tryforge/forgescript");
const structures_1 = require("../../structures");
exports.default = new forgescript_1.NativeFunction({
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
            type: forgescript_1.ArgType.String,
            required: true,
        },
        {
            name: "value",
            description: "The value to set",
            rest: false,
            required: true,
            type: forgescript_1.ArgType.String,
        },
        {
            name: "role ID",
            description: "The role to set value for",
            rest: false,
            type: forgescript_1.ArgType.Role,
            pointer: 3
        },
        {
            name: "guild ID",
            description: "The guild to pull role from",
            rest: false,
            type: forgescript_1.ArgType.Guild,
        },
    ],
    async execute(ctx, [name, value, role]) {
        role ??= ctx.role;
        if (role)
            await structures_1.DataBase.set({ type: "role", name, id: role.id, value, guildId: role.guild.id });
        return this.success();
    },
});
//# sourceMappingURL=setRoleVar.js.map