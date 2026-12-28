"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const forgescript_1 = require("@tryforge/forgescript");
const structures_1 = require("../../structures");
exports.default = new forgescript_1.NativeFunction({
    name: "$subRoleVar",
    version: "3.0.0",
    description: "Subtracts the amount from an existing role variable, returns new value",
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "name",
            description: "The name of the variable",
            required: true,
            rest: false,
            type: forgescript_1.ArgType.String,
        },
        {
            name: "amount",
            description: "The amount to subtract",
            required: true,
            rest: false,
            type: forgescript_1.ArgType.Number,
        },
        {
            name: "role ID",
            description: "The role to update value for",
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
    output: forgescript_1.ArgType.Number,
    async execute(ctx, [name, amount, role]) {
        role ??= ctx.role;
        if (!role)
            return this.success();
        const result = await structures_1.DataBase.updateNumeric(ctx, { type: "role", name, id: role.id, guildId: role.guild.id }, (value) => value - amount).catch(ctx.noop);
        return result === null ? this.stop() : this.success(result);
    },
});
//# sourceMappingURL=subRoleVar.js.map