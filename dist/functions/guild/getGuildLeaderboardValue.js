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
    name: "$getGuildLeaderboardValue",
    version: "2.0.0",
    description: "Retrieves the position of a guild in the leaderboard of a variable",
    aliases: [
        "$getServerLeaderboardValue",
        "$getGuildLeaderboardPosition",
        "$getServerLeaderboardPosition"
    ],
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
            name: "guild ID",
            description: "The guild ID of the value",
            rest: false,
            type: forgescript_1.ArgType.String,
            required: false,
        },
    ],
    output: forgescript_1.ArgType.Number,
    async execute(ctx, [name, sortType, guild]) {
        const data = await structures_1.DataBase.find({ type: "guild", name });
        const index = data.sort((x, y) => (sortType === types_1.SortType.asc
            ? Number(x.value) - Number(y.value)
            : Number(y.value) - Number(x.value))).findIndex((s) => s.id === (guild ?? ctx.guild?.id));
        return this.success(index + 1);
    },
});
//# sourceMappingURL=getGuildLeaderboardValue.js.map