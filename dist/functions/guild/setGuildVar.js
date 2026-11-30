"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const forgescript_1 = require("@tryforge/forgescript");
const structures_1 = require("../../structures");
exports.default = new forgescript_1.NativeFunction({
    name: "$setGuildVar",
    version: "2.0.0",
    description: "Assigns a value to a variable associated with a guild",
    aliases: ["$setServerVar"],
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "name",
            description: "The name of the variable",
            rest: false,
            type: forgescript_1.ArgType.String,
            required: true,
        },
        {
            name: "value",
            description: "The value to be assigned",
            rest: false,
            required: true,
            type: forgescript_1.ArgType.String,
        },
        {
            name: "guild ID",
            description: "The guild ID for which to set the variable value",
            rest: false,
            type: forgescript_1.ArgType.Guild,
            required: false,
        },
    ],
    async execute(ctx, [name, value, guild]) {
        const id = guild?.id ?? ctx.guild?.id;
        if (id)
            await structures_1.DataBase.set({ type: "guild", name, id, value });
        return this.success();
    },
});
//# sourceMappingURL=setGuildVar.js.map