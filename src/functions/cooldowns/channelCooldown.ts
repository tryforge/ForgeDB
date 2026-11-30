/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, type IExtendedCompiledFunctionField, NativeFunction } from "@tryforge/forgescript"
import { DataBase } from "../../structures"

export default new NativeFunction({
    name: "$channelCooldown",
    version: "2.0.0",
    description: "Imposes a cooldown period for a command within a specific channel",
    brackets: true,
    unwrap: false,
    args: [
        {
            name: "name",
            description: "The name for this channel cooldown",
            rest: false,
            type: ArgType.String,
            required: true,
        },
        {
            name: "duration",
            description: "The length of time the cooldown will last",
            rest: false,
            type: ArgType.Time,
            required: true,
        },
        {
            name: "code",
            description: "The code to execute when the cooldown is in effect",
            rest: false,
            type: ArgType.String,
        },
        {
            name: "channel ID",
            rest: false,
            description: "The unique identifier (id) of the channel to apply the cooldown to",
            type: ArgType.Channel,
            required: false,
        },
    ],
    async execute(ctx) {
        const code = this.data.fields[2] as IExtendedCompiledFunctionField

        const { args, return: rt } = await this["resolveMultipleArgs"](ctx, 0, 1, 3)
        if (!this["isValidReturnType"](rt)) return rt
        const [name, duration, channel] = args

        const cooldown = await DataBase.cdTimeLeft(DataBase.make_cdIdentifier({
            name,
            id: channel?.id ?? ctx.channel?.id
        }))

        if (cooldown.left !== 0) {
            ctx.setEnvironmentKey("time", cooldown.left)
            const content = await this["resolveCode"](ctx, code)
            if (!this["isValidReturnType"](content)) return content
            ctx.container.content = content.value as string
            await ctx.container.send(ctx.obj)
            return this.stop()
        }

        await DataBase.cdAdd({ name, duration, id: channel?.id ?? ctx.channel?.id })

        return this.success()
    },
})
