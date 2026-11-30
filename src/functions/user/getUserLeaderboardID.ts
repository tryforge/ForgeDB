/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "@tryforge/forgescript"
import { DataBase } from "../../structures"
import { SortType } from "../../types"

export default new NativeFunction({
    name: "$getUserLeaderboardID",
    version: "2.1.0",
    description: "Returns the user in the leaderboard of a specified position",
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
            description: "The sort type for the leaderboard: 'asc' (ascending) or 'desc' (descending)",
            rest: false,
            type: ArgType.Enum,
            enum: SortType,
        },
        {
            name: "position",
            description: "The position of the user to find",
            rest: false,
            type: ArgType.Number,
            required: true,
        },
    ],
    output: ArgType.User,
    async execute(_ctx, [name, sortType, pos]) {
        const data = await DataBase.find({ type: "user", name })
        const user = data.sort((x, y) => (
            sortType === SortType.asc
                ? Number(x.value) - Number(y.value)
                : Number(y.value) - Number(x.value)
        ))[pos - 1]
        return this.success(user?.id)
    },
})
