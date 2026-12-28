/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "@tryforge/forgescript"
import { DataBase } from "../../structures"
import { resolveChannel } from "../../utils"

export default new NativeFunction({
    name: "$subChannelVar",
    version: "3.0.0",
    description: "Subtracts the amount from an existing channel variable, returns new value",
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "name",
            description: "The name of the variable",
            required: true,
            rest: false,
            type: ArgType.String,
        },
        {
            name: "amount",
            description: "The amount to subtract",
            required: true,
            rest: false,
            type: ArgType.Number,
        },
        {
            name: "channel ID",
            description: "The channel to update value for",
            rest: false,
            type: ArgType.Channel,
        },
    ],
    output: ArgType.Number,
    async execute(ctx, [name, amount, channel]) {
        const obj = resolveChannel(ctx, channel)
        if (!obj) return this.success()

        const result = await DataBase.updateNumeric(
            ctx,
            { type: "channel", name, ...obj },
            (value) => value - amount
        ).catch(ctx.noop)

        return result === null ? this.stop() : this.success(result)
    },
})