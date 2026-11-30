/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "@tryforge/forgescript"
import { DataBase } from "../../structures"
import { SortType } from "../../types"

export default new NativeFunction({
    name: "$getMemberLeaderboardID",
    version: "2.1.0",
    description: "Returns the member in the leaderboard of a specified position",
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
            name: "sort type",
            description: "The sort order for the leaderboard, either ascending (asc) or descending (desc)",
            rest: false,
            type: ArgType.Enum,
            enum: SortType,
        },
        {
            name: "position",
            description: "The position of the member to find",
            rest: false,
            type: ArgType.Number,
            required: true,
        },
        {
            name: "guild ID",
            description: "The guild ID to which the member belongs",
            rest: false,
            type: ArgType.Guild,
        },
    ],
    output: ArgType.Member,
    async execute(ctx, [name, sortType, pos, guild]) {
        const guildId = guild?.id ?? ctx.guild?.id
        if (!guildId) return this.success()

        const data = await DataBase.find({ type: "member", name, guildId })
        const member = data.sort((x, y) => (
            sortType === SortType.asc
                ? Number(x.value) - Number(y.value)
                : Number(y.value) - Number(x.value)
        ))[pos - 1]

        return this.success(member?.id)
    },
})
