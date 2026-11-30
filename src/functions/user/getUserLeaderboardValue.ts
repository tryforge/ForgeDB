/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "@tryforge/forgescript"
import { DataBase } from "../../structures"
import { SortType } from "../../types"

export default new NativeFunction({
    name: "$getUserLeaderboardValue",
    version: "2.0.0",
    description: "Returns the position of a user in the leaderboard of a specified variable",
    aliases: ["$getUserLeaderboardPosition"],
    brackets: true,
    unwrap: true,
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
            name: "user ID",
            description: "The user ID of the value",
            rest: false,
            type: ArgType.String,
            required: false,
        },
    ],
    output: ArgType.Number,
    async execute(ctx, [name, sortType, user]) {
        const data = await DataBase.find({ type: "user", name })
        const index = data.sort((x, y) => (
            sortType === SortType.asc
                ? Number(x.value) - Number(y.value)
                : Number(y.value) - Number(x.value)
        )).findIndex((s) => s.id === (user ?? ctx.user?.id))
        return this.success(index + 1)
    },
})
