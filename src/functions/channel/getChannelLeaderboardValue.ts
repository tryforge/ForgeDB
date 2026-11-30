/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "@tryforge/forgescript"
import { DataBase } from "../../structures"
import { SortType } from "../../types"
import resolveChannel from "../../utils/resolveChannel"

export default new NativeFunction({
    name: "$getChannelLeaderboardValue",
    version: "2.0.0",
    description: "Fetches the position of a channel in the leaderboard of a variable",
    aliases: ["$getChannelLeaderboardPosition"],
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
            name: "sort type",
            description: "The sort order for the leaderboard, either ascending (asc) or descending (desc)",
            rest: false,
            type: ArgType.Enum,
            enum: SortType,
        },
        {
            name: "channel ID",
            description: "The channel ID of the value",
            rest: false,
            type: ArgType.Channel,
            required: false,
        },
    ],
    output: ArgType.Number,
    async execute(ctx, [name, sortType, channel]) {
        const obj = resolveChannel(ctx, channel)
        if (!obj?.guildId) return this.success(0)

        const data = await DataBase.find({ type: "channel", name, guildId: obj.guildId })
        const index = data
            .sort((x, y) => (
                sortType === SortType.asc
                    ? Number(x.value) - Number(y.value)
                    : Number(y.value) - Number(x.value)
            ))
            .findIndex((s) => s.id === obj.id)

        return this.success(index + 1)
    },
})
