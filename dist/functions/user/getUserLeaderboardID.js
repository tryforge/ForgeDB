"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const forgescript_1 = require("@tryforge/forgescript");
const structures_1 = require("../../structures");
const types_1 = require("../../types");
const utils_1 = require("../../utils");
exports.default = new forgescript_1.NativeFunction({
    name: "$getUserLeaderboardID",
    version: "2.1.0",
    description: "Returns the user in the leaderboard of a specified position",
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
            name: "sort type",
            description: "The sort type for the leaderboard: 'asc' (ascending) or 'desc' (descending)",
            rest: false,
            type: forgescript_1.ArgType.Enum,
            enum: types_1.SortType,
            default: "desc"
        },
        {
            name: "position",
            description: "The position of the user to find",
            rest: false,
            type: forgescript_1.ArgType.Number,
            required: true,
        },
    ],
    output: forgescript_1.ArgType.User,
    async execute(_ctx, [name, sortType, pos]) {
        const data = await structures_1.DataBase.find({ type: "user", name });
        const user = (0, utils_1.sortRecords)(data, sortType)[pos - 1];
        return this.success(user?.id);
    },
});
//# sourceMappingURL=getUserLeaderboardID.js.map