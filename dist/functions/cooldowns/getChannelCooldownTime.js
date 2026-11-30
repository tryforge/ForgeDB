"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const forgescript_1 = require("@tryforge/forgescript");
const structures_1 = require("../../structures");
exports.default = new forgescript_1.NativeFunction({
    name: "$getChannelCooldownTime",
    version: "2.0.0",
    description: "Retrieves current cooldown time in ms for a channel",
    output: forgescript_1.ArgType.Number,
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "name",
            description: "The name of the channel cooldown",
            rest: false,
            type: forgescript_1.ArgType.String,
            required: true,
        },
        {
            name: "channel ID",
            description: "The channel id to get its cooldown",
            rest: false,
            type: forgescript_1.ArgType.Channel,
            required: false,
        },
    ],
    async execute(ctx, [name, channel]) {
        const id = channel?.id ?? ctx.channel?.id;
        if (!id)
            return this.success();
        return this.success((await structures_1.DataBase.cdTimeLeft(structures_1.DataBase.make_cdIdentifier({ name, id }))).left);
    },
});
//# sourceMappingURL=getChannelCooldownTime.js.map