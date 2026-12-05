"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const forgescript_1 = require("@tryforge/forgescript");
const structures_1 = require("../../structures");
const types_1 = require("../../types");
const utils_1 = require("../../utils");
exports.default = new forgescript_1.NativeFunction({
    name: "$guildLeaderboard",
    version: "2.0.0",
    description: "Creates a guild leaderboard of a variable",
    aliases: ["$serverLeaderboard"],
    brackets: true,
    unwrap: false,
    args: [
        {
            name: "name",
            description: "The name of the variable to query",
            rest: false,
            type: forgescript_1.ArgType.String,
            required: true,
        },
        {
            name: "sort type",
            description: "The sort order for the leaderboard, either ascending (asc) or descending (desc)",
            rest: false,
            type: forgescript_1.ArgType.Enum,
            enum: types_1.SortType,
            default: "desc"
        },
        {
            name: "max",
            description: "The maximum number of rows per page",
            rest: false,
            type: forgescript_1.ArgType.Number,
            default: 10
        },
        {
            name: "page",
            description: "The page number",
            rest: false,
            type: forgescript_1.ArgType.Number,
            default: 1
        },
        {
            name: "separator",
            description: "The separator to use for each row",
            rest: false,
            type: forgescript_1.ArgType.String,
        },
        {
            name: "envValue",
            description: "The variable name to use for $env, retrieve the id with $env[<name>;id] and the value with $env[<name>;value]",
            rest: false,
            required: false,
            type: forgescript_1.ArgType.String,
        },
        {
            name: "envPosition",
            description: "The variable name to use for $env, retrieve the position with $env[<name>]",
            required: false,
            rest: false,
            type: forgescript_1.ArgType.String,
        },
        {
            name: "code",
            description: "The code to execute for each row. Remember to use $return, otherwise it will not return anything",
            rest: false,
            type: forgescript_1.ArgType.String,
            required: false,
        },
    ],
    output: forgescript_1.ArgType.String,
    async execute(ctx) {
        const code = this.hasField(7)
            ? this.data.fields[7]
            : undefined;
        const { args, return: rt } = await this["resolveMultipleArgs"](ctx, 0, 1, 2, 3, 4, 5, 6);
        if (!this["isValidReturnType"](rt))
            return rt;
        const [name, sortType, max, page, sep, valueVar, positionVar] = args;
        const limit = Number(max) || 10;
        const pag = Number(page) || 1;
        const elements = new Array();
        const rows = await structures_1.DataBase.find({ type: "guild", name })
            .then((x) => (0, utils_1.sortRecords)(x, sortType))
            .then((x) => x.slice(pag * limit - limit, pag * limit));
        for (let i = 0, len = rows.length; i < len; i++) {
            const index = pag * limit - limit + i + 1;
            const row = rows[i];
            const guildName = ctx.client.guilds.cache.get(row.id)?.name;
            const info = { guildName, ...row };
            ctx.setEnvironmentKey(positionVar || "", index);
            ctx.setEnvironmentKey(valueVar || "", info);
            if (!code) {
                elements.push(`${index}. ${guildName} ~ ${row.value}`);
                continue;
            }
            const execution = await this["resolveCode"](ctx, code);
            if (execution.value)
                elements.push(execution.value);
        }
        return this.success(elements.join(sep || "\n"));
    },
});
//# sourceMappingURL=guildLeaderboard.js.map