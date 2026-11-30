/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "@tryforge/forgescript"
import { DataBase } from "../../structures"

export default new NativeFunction({
    name: "$getGuildLeaderboardLength",
    version: "2.0.0",
    description: "Retrieves the length of a guild leaderboard",
    aliases: ["$getServerLeaderboardLength"],
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "name",
            description: "The name of the variable to query",
            rest: false,
            type: ArgType.String,
            required: true,
        },
        {
            name: "length",
            description: "The number of guilds per page",
            rest: false,
            type: ArgType.Number,
            required: false,
        },
        {
            name: "decimals",
            description: "Whether to return decimals for more precise results (default: false)",
            rest: false,
            type: ArgType.Boolean,
            required: false,
        },
    ],
    output: ArgType.Number,
    async execute(_ctx, [name, length, decimals]) {
        const data = await DataBase.find({ type: "guild", name })
        data.sort((a, b) => parseInt(a.value) - parseInt(b.value))
        const number = data.length / (length ?? 1)
        return this.success(decimals ? number : number % 1 ? Math.floor(number) + 1 : number)
    },
})
