/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "@tryforge/forgescript"
import { DataBase } from "../../structures"
import { ForgeDB } from "../.."

export default new NativeFunction({
    name: "$getVar",
    version: "1.0.0",
    description: "Returns an identifier's value in a variable",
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
            name: "id",
            description: "The identifier of the value (a user, guild, channel, message, etc)",
            rest: false,
            type: ArgType.String,
            required: true,
        },
        {
            name: "default",
            description: "The default value if the identifier doesn't exist in the variable",
            rest: false,
            required: false,
            type: ArgType.String,
        },
    ],
    output: ArgType.Unknown,
    async execute(ctx, [name, id, def]) {
        const data = await DataBase.get({ type: "old", name, id }).then((x) => x?.value)

        if (data === null || data === undefined) {
            if (def) return this.successJSON(def)

            const fallback = await ForgeDB.resolveDefault(ctx, name)
            return fallback === ForgeDB.STOP ? this.stop() : this.successJSON(fallback)
        }

        return this.successJSON(data)
    },
})
