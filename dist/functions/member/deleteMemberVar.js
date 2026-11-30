"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const forgescript_1 = require("@tryforge/forgescript");
const structures_1 = require("../../structures");
exports.default = new forgescript_1.NativeFunction({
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
            type: forgescript_1.ArgType.String,
            required: true,
        },
        {
            name: "member ID",
            description: "The identifier of the value",
            rest: false,
            type: forgescript_1.ArgType.User,
            required: false,
        },
        {
            name: "guild ID",
            description: "The guild to which the member belongs",
            rest: false,
            type: forgescript_1.ArgType.Guild,
            required: false,
        },
    ],
    async execute(ctx, [name, member, guild]) {
        const id = member?.id ?? ctx.member?.id;
        const guildId = guild?.id ?? ctx.guild?.id;
        if (!id || !guildId)
            return this.success();
        await structures_1.DataBase.delete({ type: "member", name, id, guildId });
        return this.success();
    },
});
//# sourceMappingURL=deleteMemberVar.js.map