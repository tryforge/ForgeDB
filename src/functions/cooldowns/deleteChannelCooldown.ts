/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "@tryforge/forgescript"
import { DataBase } from "../../structures"

export default new NativeFunction({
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
            type: ArgType.String,
            required: true,
        },
        {
            name: "channel ID",
            description: "The channel to delete the cooldown from",
            rest: false,
            type: ArgType.Channel,
            required: false,
        },
    ],
    async execute(ctx, [name, channel]) {
        await DataBase.cdDelete(DataBase.make_cdIdentifier({ name, id: channel?.id ?? ctx.channel?.id }))
        return this.success()
    },
})
