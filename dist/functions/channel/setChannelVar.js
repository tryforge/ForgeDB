"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const forgescript_1 = require("@tryforge/forgescript");
const structures_1 = require("../../structures");
const resolveChannel_1 = __importDefault(require("../../utils/resolveChannel"));
exports.default = new forgescript_1.NativeFunction({
    name: "$setChannelVar",
    version: "2.0.0",
    description: "Assigns a value to a variable associated with a channel",
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "name",
            description: "The name of the variable to set the value in",
            rest: false,
            type: forgescript_1.ArgType.String,
            required: true,
        },
        {
            name: "value",
            description: "The value to be assigned",
            rest: false,
            required: true,
            type: forgescript_1.ArgType.String,
        },
        {
            name: "channel ID",
            description: "The channel for which to set the variable value",
            rest: false,
            type: forgescript_1.ArgType.Channel,
            required: false,
        },
    ],
    async execute(ctx, [name, value, channel]) {
        const obj = (0, resolveChannel_1.default)(ctx, channel);
        if (obj)
            await structures_1.DataBase.set({ type: "channel", name, value, ...obj });
        return this.success();
    },
});
//# sourceMappingURL=setChannelVar.js.map