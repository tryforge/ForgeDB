/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "@tryforge/forgescript"
import { DataBase } from "../../structures"
import { ForgeDB } from "../.."

export default new NativeFunction({
    name: "$getMessageVar",
    version: "2.0.0",
    description: "Returns a variable's value of a message",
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
            name: "message ID",
            description: "The ID of the message",
            rest: false,
            type: ArgType.String,
            required: false,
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
    async execute(ctx, [name, messageId, def]) {
        const id = messageId || ctx.message?.id
        if (!id) return this.success()

        const data = await DataBase.get({ type: "message", name, id }).then((x) => x?.value)
        if (data === null || data === undefined) {
            if (def) return this.successJSON(def)

            const fallback = await ForgeDB.resolveDefault(ctx, name)
            return fallback === ForgeDB.STOP ? this.stop() : this.successJSON(fallback)
        }

        return this.successJSON(data)
    },
})
