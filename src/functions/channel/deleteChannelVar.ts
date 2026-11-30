/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "@tryforge/forgescript"
import { DataBase } from "../../structures"
import resolveChannel from "../../utils/resolveChannel"

export default new NativeFunction({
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
            type: ArgType.String,
            required: true,
        },
        {
            name: "channel ID",
            description: "The unique identifier of the value to delete",
            rest: false,
            type: ArgType.Channel,
            required: false,
        },
    ],
    async execute(ctx, [name, channel]) {
        const obj = resolveChannel(ctx, channel)
        if (obj) await DataBase.delete({ type: "channel", name, ...obj })
        return this.success()
    },
})
