/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "@tryforge/forgescript"
import { DataBase } from "../../structures"
import { ForgeDB } from "../.."

export default new NativeFunction({
    name: "$getUserVar",
    version: "2.0.0",
    description: "Retrieves the value of a specified variable for a user",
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
            name: "user ID",
            description: "The identifier of the user",
            rest: false,
            type: ArgType.User,
            required: false,
        },
        {
            name: "default value",
            description: "The default value if the identifier doesn't exist in the variable",
            rest: false,
            required: false,
            type: ArgType.String,
        },
    ],
    output: ArgType.Unknown,
    async execute(ctx, [name, user, def]) {
        const id = user?.id ?? ctx.user?.id
        if (!id) return this.success()

        const data = await DataBase.get({ type: "user", name, id }).then((x) => x?.value)
        if (data === null || data === undefined) {
            if (def) return this.successJSON(def)

            const fallback = await ForgeDB.resolveDefault(ctx, name)
            return fallback === ForgeDB.STOP ? this.stop() : this.successJSON(fallback)
        }

        return this.successJSON(data)
    },
})
