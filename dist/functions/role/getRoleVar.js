"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const forgescript_1 = require("@tryforge/forgescript");
const structures_1 = require("../../structures");
const __1 = require("../..");
exports.default = new forgescript_1.NativeFunction({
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
        {
            name: "default",
            description: "The default value if the identifier doesn't exist in the variable",
            rest: false,
            type: forgescript_1.ArgType.String,
        },
    ],
    output: forgescript_1.ArgType.Unknown,
    async execute(ctx, [name, role, _, def]) {
        role ??= ctx.role;
        if (!role)
            return this.success();
        const data = await structures_1.DataBase.get({
            type: "role",
            name,
            id: role.id,
            guildId: role.guild.id
        }).then((x) => x?.value);
        if (data === null || data === undefined) {
            if (def)
                return this.successJSON(def);
            const fallback = await __1.ForgeDB.resolveDefault(ctx, name);
            return fallback === __1.ForgeDB.STOP ? this.stop() : this.successJSON(fallback);
        }
        return this.successJSON(data);
    },
});
//# sourceMappingURL=getRoleVar.js.map