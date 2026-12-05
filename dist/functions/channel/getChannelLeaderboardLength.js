"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const forgescript_1 = require("@tryforge/forgescript");
const structures_1 = require("../../structures");
const utils_1 = require("../../utils");
exports.default = new forgescript_1.NativeFunction({
    name: "$getChannelLeaderboardLength",
    version: "2.0.0",
    description: "Returns the total number of entries in a channel leaderboard",
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "name",
            description: "The name of the variable to query",
            rest: false,
            type: forgescript_1.ArgType.String,
            required: true,
        },
        {
            name: "guild ID",
            description: "The guild ID for which to retrieve channel variables",
            rest: false,
            type: forgescript_1.ArgType.Guild,
            required: false,
        },
        {
            name: "length",
            description: "The number of users per page",
            rest: false,
            type: forgescript_1.ArgType.Number,
            required: false,
            default: 1
        },
        {
            name: "decimals",
            description: "Whether to return decimals for more precise results",
            rest: false,
            type: forgescript_1.ArgType.Boolean,
            required: false,
            default: false
        },
    ],
    output: forgescript_1.ArgType.Number,
    async execute(ctx, [name, guild, length, decimals]) {
        const guildId = guild?.id ?? ctx.guild?.id;
        if (!guildId)
            return this.success(0);
        const data = await structures_1.DataBase.find({ type: "channel", name, guildId });
        return this.success((0, utils_1.pageCount)(data.length, length, decimals));
    },
});
//# sourceMappingURL=getChannelLeaderboardLength.js.map