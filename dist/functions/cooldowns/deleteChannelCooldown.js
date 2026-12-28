"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const forgescript_1 = require("@tryforge/forgescript");
const structures_1 = require("../../structures");
exports.default = new forgescript_1.NativeFunction({
    name: "$deleteChannelCooldown",
    version: "2.0.0",
    description: "Deletes an existing channel cooldown",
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
            description: "The channel to delete the cooldown from",
            rest: false,
            type: forgescript_1.ArgType.Channel,
            required: false,
        },
    ],
    async execute(ctx, [name, channel]) {
        await structures_1.DataBase.cdDelete(structures_1.DataBase.make_cdIdentifier({ name, id: channel?.id ?? ctx.channel?.id }));
        return this.success();
    },
});
//# sourceMappingURL=deleteChannelCooldown.js.map