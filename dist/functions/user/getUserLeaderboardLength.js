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
    name: "$getUserLeaderboardLength",
    version: "2.0.0",
    description: "Returns the length of a user leaderboard",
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
            name: "length",
            description: "The length of users per page",
            rest: false,
            type: forgescript_1.ArgType.Number,
            required: false,
            default: 1
        },
        {
            name: "decimals",
            description: "Whether to return decimals for more accurate results",
            rest: false,
            type: forgescript_1.ArgType.Boolean,
            required: false,
            default: false
        },
    ],
    output: forgescript_1.ArgType.Number,
    async execute(_ctx, [name, length, decimals]) {
        const data = await structures_1.DataBase.find({ type: "user", name });
        return this.success((0, utils_1.pageCount)(data.length, length, decimals));
    },
});
//# sourceMappingURL=getUserLeaderboardLength.js.map