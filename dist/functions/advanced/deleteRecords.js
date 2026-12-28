"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const forgescript_1 = require("@tryforge/forgescript");
const types_1 = require("../../types");
const structures_1 = require("../../structures");
const typeorm_1 = require("typeorm");
exports.default = new forgescript_1.NativeFunction({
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
            type: forgescript_1.ArgType.String,
            required: false,
        },
        {
            name: "id",
            description: "The unique identifier of the user, guild, channel, or any other type",
            rest: false,
            type: forgescript_1.ArgType.String,
            required: false,
        },
        {
            name: "type",
            description: "The type or category of the variable",
            rest: false,
            type: forgescript_1.ArgType.Enum,
            enum: types_1.VariableType,
            required: false,
        },
        {
            name: "value",
            description: "The value associated with the variable",
            rest: false,
            type: forgescript_1.ArgType.String,
            required: false,
        },
        {
            name: "guild ID",
            description: "The unique identifier of the guild to which the member, channel, or role belongs",
            rest: false,
            type: forgescript_1.ArgType.Guild,
            required: false,
        },
    ],
    output: forgescript_1.ArgType.Number,
    async execute(_ctx, [name, id, type, value, guild]) {
        let search = {};
        let n = 0;
        if (name)
            search = { name: (0, typeorm_1.Like)(name) };
        if (id)
            search = { ...search, id };
        if (type !== null)
            search = { ...search, type: types_1.VariableType[type]?.toString() };
        if (value)
            search = { ...search, value: (0, typeorm_1.Like)(value) };
        if (guild)
            search = { ...search, guildId: guild.id };
        for (const record of await structures_1.DataBase.find({ ...search })) {
            const data = await structures_1.DataBase.delete({ identifier: record.identifier });
            n += data.affected ?? 0;
        }
        return this.success(n);
    },
});
//# sourceMappingURL=deleteRecords.js.map