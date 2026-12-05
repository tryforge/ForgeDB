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
    name: "$deleteChannelVar",
    version: "2.0.0",
    description: "Removes a value from a variable associated with a channel",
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
            name: "channel ID",
            description: "The unique identifier of the value to delete",
            rest: false,
            type: forgescript_1.ArgType.Channel,
            required: false,
        },
    ],
    async execute(ctx, [name, channel]) {
        const obj = (0, utils_1.resolveChannel)(ctx, channel);
        if (obj)
            await structures_1.DataBase.delete({ type: "channel", name, ...obj });
        return this.success();
    },
});
//# sourceMappingURL=deleteChannelVar.js.map