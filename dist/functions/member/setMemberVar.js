"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const forgescript_1 = require("@tryforge/forgescript");
const structures_1 = require("../../structures");
exports.default = new forgescript_1.NativeFunction({
    name: "$setMemberVar",
    version: "2.0.0",
    description: "Sets a member's value in a variable",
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
            name: "member ID",
            description: "The ID of the member",
            rest: false,
            type: forgescript_1.ArgType.Member,
            required: false,
            pointer: 3
        },
        {
            name: "guild ID",
            description: "The guild ID",
            rest: false,
            type: forgescript_1.ArgType.Guild,
            required: false,
        },
    ],
    brackets: true,
    async execute(ctx, [name, value, member, guild]) {
        const id = member?.id ?? ctx.member?.id;
        const guildId = guild?.id ?? ctx.guild?.id;
        if (!id || !guildId)
            return this.success();
        await structures_1.DataBase.set({ type: "member", name, id, value, guildId });
        return this.success();
    },
});
//# sourceMappingURL=setMemberVar.js.map