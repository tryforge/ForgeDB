/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "@tryforge/forgescript"
import { resolveChannel } from "../../utils"
import { DataBase } from "../../structures"
import { ForgeDB } from "../.."

export default new NativeFunction({
    name: "$getChannelVar",
    version: "2.0.0",
    description: "Retrieves the value of a variable associated with a channel",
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
            name: "channel ID",
            description: "The channel for which to retrieve the variable value",
            rest: false,
            type: ArgType.Channel,
            required: false,
        },
        {
            name: "default",
            description: "The default value to return if the identifier doesn't exist in the variable",
            rest: false,
            required: false,
            type: ArgType.String,
        },
    ],
    output: ArgType.Unknown,
    async execute(ctx, [name, channel, def]) {
        const obj = resolveChannel(ctx, channel)
        if (!obj) return this.success()

        const data = await DataBase.get({ type: "channel", name, ...obj }).then((x) => x?.value)
        if (data === null || data === undefined) {
            if (def) return this.successJSON(def)

            const fallback = await ForgeDB.resolveDefault(ctx, name)
            return fallback === ForgeDB.STOP ? this.stop() : this.successJSON(fallback)
        }

        return this.successJSON(data)
    },
})
