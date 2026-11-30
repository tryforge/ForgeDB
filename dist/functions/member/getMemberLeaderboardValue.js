"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const forgescript_1 = require("@tryforge/forgescript");
const structures_1 = require("../../structures");
const types_1 = require("../../types");
exports.default = new forgescript_1.NativeFunction({
    name: "$getMemberLeaderboardValue",
    version: "2.0.0",
    description: "Retrieves the position of a member in the leaderboard of a variable",
    aliases: ["$getMemberLeaderboardPosition"],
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
            name: "sort type",
            description: "The sort order for the leaderboard, either ascending (asc) or descending (desc)",
            rest: false,
            type: forgescript_1.ArgType.Enum,
            enum: types_1.SortType,
        },
        {
            name: "member ID",
            description: "The member ID for which to retrieve the position",
            rest: false,
            type: forgescript_1.ArgType.String,
            required: false,
        },
        {
            name: "guild ID",
            description: "The guild ID to which the member belongs",
            rest: false,
            type: forgescript_1.ArgType.Guild,
            required: false,
        },
    ],
    output: forgescript_1.ArgType.Number,
    async execute(ctx, [name, sortType, member, guild]) {
        const guildId = guild?.id ?? ctx.guild?.id;
        if (!guildId)
            return this.success(0);
        const data = await structures_1.DataBase.find({ type: "member", name, guildId });
        const index = data.sort((x, y) => (sortType === types_1.SortType.asc
            ? Number(x.value) - Number(y.value)
            : Number(y.value) - Number(x.value))).findIndex((s) => s.id === (member ?? ctx.member?.id));
        return this.success(index + 1);
    },
});
//# sourceMappingURL=getMemberLeaderboardValue.js.map