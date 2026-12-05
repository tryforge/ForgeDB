"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const forgescript_1 = require("@tryforge/forgescript");
const utils_1 = require("../../utils");
const structures_1 = require("../../structures");
const types_1 = require("../../types");
exports.default = new forgescript_1.NativeFunction({
    name: "$getChannelLeaderboardValue",
    version: "2.0.0",
    description: "Fetches the position of a channel in the leaderboard of a variable",
    aliases: ["$getChannelLeaderboardPosition"],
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
            default: "desc"
        },
        {
            name: "channel ID",
            description: "The channel ID of the value",
            rest: false,
            type: forgescript_1.ArgType.Channel,
            required: false,
        },
    ],
    output: forgescript_1.ArgType.Number,
    async execute(ctx, [name, sortType, channel]) {
        const obj = (0, utils_1.resolveChannel)(ctx, channel);
        if (!obj?.guildId)
            return this.success(0);
        const data = await structures_1.DataBase.find({ type: "channel", name, guildId: obj.guildId });
        const index = (0, utils_1.sortRecords)(data, sortType).findIndex((s) => s.id === obj.id);
        return this.success(index + 1);
    },
});
//# sourceMappingURL=getChannelLeaderboardValue.js.map