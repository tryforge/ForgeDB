/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, type IExtendedCompiledFunctionField, NativeFunction } from "@tryforge/forgescript"
import { DataBase } from "../../structures"
import { SortType } from "../../types"

export default new NativeFunction({
    name: "$memberLeaderboard",
    version: "2.0.0",
    description: "Creates a leaderboard of members for a variable",
    output: ArgType.String,
    brackets: true,
    unwrap: false,
    args: [
        {
            name: "name",
            description: "The name of the variable to create the leaderboard for",
            rest: false,
            type: ArgType.String,
            required: true,
        },
        {
            name: "guild ID",
            description: "The guild ID for which to retrieve the variable of members",
            rest: false,
            type: ArgType.Guild,
            required: false,
        },
        {
            name: "sort type",
            description: "The sort order for the leaderboard, either ascending (asc) or descending (desc)",
            rest: false,
            type: ArgType.Enum,
            enum: SortType,
        },
        {
            name: "max",
            description: "The maximum number of rows per page",
            rest: false,
            type: ArgType.Number,
        },
        {
            name: "page",
            description: "The page number",
            rest: false,
            type: ArgType.Number,
        },
        {
            name: "separator",
            description: "The separator to use for each row",
            rest: false,
            type: ArgType.String,
        },
        {
            name: "envValue",
            description: "The variable name to use for $env, retrieve the id with $env[<name>;id] and the value with $env[<name>;value]",
            rest: false,
            required: false,
            type: ArgType.String,
        },
        {
            name: "envPosition",
            description: "The variable name to use for $env, retrieve the position with $env[<name>]",
            required: false,
            rest: false,
            type: ArgType.String,
        },
        {
            name: "code",
            description: "The code to execute for each row. Remember to use $return, otherwise it will not return anything",
            rest: false,
            type: ArgType.String,
            required: false,
        },
    ],
    async execute(ctx) {
        const code = this.hasField(8)
            ? this.data.fields[8] as IExtendedCompiledFunctionField
            : undefined

        const { args, return: rt } = await this["resolveMultipleArgs"](ctx, 0, 1, 2, 3, 4, 5, 6, 7)
        if (!this["isValidReturnType"](rt)) return rt
        const [name, guild, sortType, max, page, sep, valueVar, positionVar] = args

        const guildId = guild?.id ?? ctx.guild?.id
        if (!guildId) return this.success()

        const limit = Number(max) || 10
        const pag = Number(page) || 1

        const elements = new Array<string>()
        const rows = await DataBase.find({ type: "member", name, guildId })
            .then((x) => x.sort((x, y) => (
                sortType === SortType.asc
                    ? Number(x.value) - Number(y.value)
                    : Number(y.value) - Number(x.value)
            )))
            .then((x) => x.slice(pag * limit - limit, pag * limit))

        for (let i = 0, len = rows.length; i < len; i++) {
            const index = pag * limit - limit + i + 1
            const row = rows[i]
            const username = ctx.client.guilds.cache.get(guildId)?.members.cache.get(row.id)?.user.username

            const info = { username, ...row }
            ctx.setEnvironmentKey(positionVar || "", index)
            ctx.setEnvironmentKey(valueVar || "", info)
            if (!code) {
                elements.push(`${index}. ${username} ~ ${row.value}`)
                continue
            }
            const execution = await this["resolveCode"](ctx, code)
            if (execution.value) elements.push(execution.value as string)
        }

        return this.success(elements.join(sep || "\n"))
    },
})
