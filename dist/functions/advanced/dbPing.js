"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const forgescript_1 = require("@tryforge/forgescript");
const structures_1 = require("../../structures");
const perf_hooks_1 = require("perf_hooks");
exports.default = new forgescript_1.NativeFunction({
    name: "$dbPing",
    aliases: ["$dbLatency"],
    version: "2.0.9",
    description: "Returns the database ping",
    unwrap: true,
    brackets: false,
    args: [
        {
            name: "full",
            description: "Whether to return the max decimals",
            type: forgescript_1.ArgType.Boolean,
            required: false,
            rest: false,
        },
    ],
    output: forgescript_1.ArgType.String,
    async execute(_ctx, [full]) {
        const start = perf_hooks_1.performance.now();
        await structures_1.DataBase.query("SELECT 1");
        const end = perf_hooks_1.performance.now();
        let res = end - start;
        if (!full)
            res = Number(res.toFixed(2));
        return this.success(res);
    },
});
//# sourceMappingURL=dbPing.js.map