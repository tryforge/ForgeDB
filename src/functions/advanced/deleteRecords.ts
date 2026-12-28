/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "@tryforge/forgescript"
import { VariableType } from "../../types"
import { DataBase } from "../../structures"
import { Like } from "typeorm"

export default new NativeFunction({
    name: "$deleteRecords",
    version: "2.0.8",
    description: "Deletes variables associated with your inputs, returns number of deleted records",
    aliases: ["$deleteVars", "$deleteVariables"],
    unwrap: true,
    brackets: true,
    args: [
        {
            name: "name",
            description: "The name of the variable from which you want to delete the value",
            rest: false,
            type: ArgType.String,
            required: false,
        },
        {
            name: "id",
            description: "The unique identifier of the user, guild, channel, or any other type",
            rest: false,
            type: ArgType.String,
            required: false,
        },
        {
            name: "type",
            description: "The type or category of the variable",
            rest: false,
            type: ArgType.Enum,
            enum: VariableType,
            required: false,
        },
        {
            name: "value",
            description: "The value associated with the variable",
            rest: false,
            type: ArgType.String,
            required: false,
        },
        {
            name: "guild ID",
            description: "The unique identifier of the guild to which the member, channel, or role belongs",
            rest: false,
            type: ArgType.Guild,
            required: false,
        },
    ],
    output: ArgType.Number,
    async execute(_ctx, [name, id, type, value, guild]) {
        let search = {}
        let n = 0

        if (name) search = { name: Like(name) }
        if (id) search = { ...search, id }
        if (type !== null) search = { ...search, type: VariableType[type]?.toString() }
        if (value) search = { ...search, value: Like(value) }
        if (guild) search = { ...search, guildId: guild.id }

        for (const record of await DataBase.find({ ...search })) {
            const data = await DataBase.delete({ identifier: record.identifier })
            n += data.affected ?? 0
        }

        return this.success(n)
    },
})
