/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "@tryforge/forgescript"
import { DataBase } from "../../structures"

export default new NativeFunction({
    name: "$getChannelCooldownTime",
    version: "2.0.0",
    description: "Retrieves current cooldown time in ms for a channel",
    output: ArgType.Number,
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "name",
            description: "The name of the channel cooldown",
            rest: false,
            type: ArgType.String,
            required: true,
        },
        {
            name: "channel ID",
            description: "The channel id to get its cooldown",
            rest: false,
            type: ArgType.Channel,
            required: false,
        },
    ],
    async execute(ctx, [name, channel]) {
        const id = channel?.id ?? ctx.channel?.id
        if (!id) return this.success()
        return this.success((await DataBase.cdTimeLeft(DataBase.make_cdIdentifier({ name, id }))).left)
    },
})
