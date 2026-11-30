/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "@tryforge/forgescript"
import { DataBase } from "../../structures"

export default new NativeFunction({
    name: "$deleteUserVar",
    version: "2.0.0",
    description: "Deletes a value from a user variable",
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
            name: "user ID",
            description: "The ID of the user",
            rest: false,
            type: ArgType.User,
            required: false,
        },
    ],
    async execute(ctx, [name, user]) {
        const id = user?.id ?? ctx.user?.id
        if (id) await DataBase.delete({ type: "user", name, id })
        return this.success()
    },
})
