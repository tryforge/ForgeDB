/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "@tryforge/forgescript"
import { DataBase } from "../../structures"

export default new NativeFunction({
    name: "$setUserVar",
    version: "2.0.0",
    description: "Sets a user's value in a variable",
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
            name: "value",
            description: "The value to set",
            rest: false,
            required: true,
            type: ArgType.String,
        },
        {
            name: "user ID",
            description: "The user id of the variable",
            rest: false,
            type: ArgType.User,
            required: false,
        },
    ],
    async execute(ctx, [name, value, user]) {
        const id = user?.id ?? ctx.user?.id
        if (id) await DataBase.set({ type: "user", name, id, value })
        return this.success()
    },
})
