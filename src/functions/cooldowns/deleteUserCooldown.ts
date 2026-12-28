/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "@tryforge/forgescript"
import { DataBase } from "../../structures"

export default new NativeFunction({
    name: "$deleteUserCooldown",
    version: "2.0.0",
    description: "Deletes an existing user cooldown",
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "name",
            description: "The name of the user cooldown",
            rest: false,
            type: ArgType.String,
            required: true,
        },
        {
            name: "user ID",
            description: "The user to delete the cooldown from",
            rest: false,
            type: ArgType.User,
            required: false,
        },
    ],
    async execute(ctx, [name, user]) {
        await DataBase.cdDelete(DataBase.make_cdIdentifier({ name, id: user?.id ?? ctx.user?.id }))
        return this.success()
    },
})
