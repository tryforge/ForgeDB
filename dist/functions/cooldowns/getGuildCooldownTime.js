"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const forgescript_1 = require("@tryforge/forgescript");
const structures_1 = require("../../structures");
exports.default = new forgescript_1.NativeFunction({
    name: "$getGuildCooldownTime",
    version: "2.0.0",
    description: "Retrieves current cooldown time in ms for a guild",
    output: forgescript_1.ArgType.Number,
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "name",
            description: "The name of the guild cooldown",
            rest: false,
            type: forgescript_1.ArgType.String,
            required: true,
        },
        {
            name: "guild ID",
            description: "The guild id to get its cooldown",
            rest: false,
            type: forgescript_1.ArgType.Guild,
            required: false,
        },
    ],
    async execute(ctx, [name, guild]) {
        return this.success((await structures_1.DataBase.cdTimeLeft(structures_1.DataBase.make_cdIdentifier({
            name,
            id: guild?.id ?? ctx.guild?.id
        }))).left);
    },
});
//# sourceMappingURL=getGuildCooldownTime.js.map