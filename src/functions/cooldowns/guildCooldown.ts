/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, type IExtendedCompiledFunctionField, NativeFunction } from "@tryforge/forgescript"
import { DataBase } from "../../structures"

export default new NativeFunction({
    name: "$guildCooldown",
    version: "2.0.0",
    description: "Adds a cooldown to a command for a guild",
    brackets: true,
    unwrap: false,
    args: [
        {
            name: "name",
            description: "The name for this guild cooldown",
            rest: false,
            type: ArgType.String,
            required: true,
        },
        {
            name: "duration",
            description: "The duration of the cooldown",
            rest: false,
            type: ArgType.Time,
            required: true,
        },
        {
            name: "code",
            description: "The code to execute if the cooldown is active",
            rest: false,
            type: ArgType.String,
        },
        {
            name: "guild ID",
            rest: false,
            description: "The guild id to assign the cooldown to",
            type: ArgType.Guild,
            required: false,
        },
    ],
    async execute(ctx) {
        const code = this.data.fields[2] as IExtendedCompiledFunctionField

        const { args, return: rt } = await this["resolveMultipleArgs"](ctx, 0, 1, 3)
        if (!this["isValidReturnType"](rt)) return rt
        const [name, duration, guild] = args

        const cooldown = await DataBase.cdTimeLeft(DataBase.make_cdIdentifier({
            name,
            id: guild?.id ?? ctx.guild?.id
        }))

        if (cooldown.left !== 0) {
            ctx.setEnvironmentKey("time", cooldown.left)
            const content = await this["resolveCode"](ctx, code)
            if (!this["isValidReturnType"](content)) return content
            ctx.container.content = content.value as string
            await ctx.container.send(ctx.obj)
            return this.stop()
        }

        await DataBase.cdAdd({ name, duration, id: guild?.id ?? ctx.guild?.id })

        return this.success()
    },
})
