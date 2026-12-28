"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const forgescript_1 = require("@tryforge/forgescript");
const structures_1 = require("../../structures");
exports.default = new forgescript_1.NativeFunction({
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
            type: forgescript_1.ArgType.String,
            required: true,
        },
        {
            name: "role ID",
            description: "The ID of the role",
            rest: false,
            type: forgescript_1.ArgType.Role,
            pointer: 2
        },
        {
            name: "guild ID",
            description: "The guild to pull role from",
            rest: false,
            type: forgescript_1.ArgType.Guild,
        },
    ],
    async execute(ctx, [name, role, guild]) {
        role ??= ctx.role;
        if (role)
            await structures_1.DataBase.delete({ type: "role", name, id: role.id, guildId: role.guild.id });
        return this.success();
    },
});
//# sourceMappingURL=deleteRoleVar.js.map