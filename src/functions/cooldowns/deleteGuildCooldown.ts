/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "@tryforge/forgescript"
import { DataBase } from "../../structures"

export default new NativeFunction({
    name: "$deleteGuildCooldown",
    version: "2.0.0",
    description: "Deletes an existing guild cooldown",
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "name",
            description: "The name of the guild cooldown",
            rest: false,
            type: ArgType.String,
            required: true,
        },
        {
            name: "guild ID",
            description: "The guild to delete the cooldown from",
            rest: false,
            type: ArgType.Guild,
            required: false,
        },
    ],
    async execute(ctx, [name, guild]) {
        await DataBase.cdDelete(DataBase.make_cdIdentifier({ name, id: guild?.id ?? ctx.guild?.id }))
        return this.success()
    },
})
