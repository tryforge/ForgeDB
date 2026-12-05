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
    name: "$channelLeaderboard",
    version: "2.0.0",
    description: "Creates a leaderboard specific to channels based on a variable",
    output: forgescript_1.ArgType.String,
    brackets: true,
    unwrap: false,
    args: [
        {
            name: "name",
            description: "The name of the variable used to create the leaderboard",
            rest: false,
            type: forgescript_1.ArgType.String,
            required: true,
        },
        {
            name: "guild ID",
            description: "The unique identifier of the guild for which you want to retrieve channel variables",
            rest: false,
            type: forgescript_1.ArgType.Guild,
            required: false,
        },
        {
            name: "sort type",
            description: "The sorting order for the leaderboard, either ascending (asc) or descending (desc)",
            rest: false,
            type: forgescript_1.ArgType.Enum,
            enum: types_1.SortType,
            default: "desc"
        },
        {
            name: "max",
            description: "The maximum number of entries to display per page on the leaderboard",
            rest: false,
            type: forgescript_1.ArgType.Number,
            default: 10
        },
        {
            name: "page",
            description: "The specific page number of the leaderboard you wish to view",
            rest: false,
            type: forgescript_1.ArgType.Number,
            default: 1
        },
        {
            name: "separator",
            description: "The separator to be utilized between each row in the leaderboard",
            rest: false,
            type: forgescript_1.ArgType.String,
        },
        {
            name: "envValue",
            description: "The variable name to employ for $env, facilitating the retrieval of identifiers and values using $env[<name>;id] and $env[<name>;value] respectively",
            rest: false,
            required: false,
            type: forgescript_1.ArgType.String,
        },
        {
            name: "envPosition",
            description: "The variable name utilized for $env to acquire the position using $env[<name>]",
            required: false,
            rest: false,
            type: forgescript_1.ArgType.String,
        },
        {
            name: "code",
            description: "The code executed for each row. Remember to use $return, otherwise it will not return anything",
            rest: false,
            type: forgescript_1.ArgType.String,
            required: false,
        },
    ],
    async execute(ctx) {
        const code = this.hasField(8)
            ? this.data.fields[8]
            : undefined;
        const { args, return: rt } = await this["resolveMultipleArgs"](ctx, 0, 1, 2, 3, 4, 5, 6, 7);
        if (!this["isValidReturnType"](rt))
            return rt;
        const [name, guild, sortType, max, page, sep, valueVar, positionVar] = args;
        const guildId = guild?.id ?? ctx.guild?.id;
        if (!guildId)
            return this.success();
        const limit = Number(max) || 10;
        const pag = Number(page) || 1;
        const elements = new Array();
        const rows = await structures_1.DataBase.find({ type: "channel", name, guildId })
            .then((x) => (0, utils_1.sortRecords)(x, sortType))
            .then((x) => x.slice(pag * limit - limit, pag * limit));
        for (let i = 0, len = rows.length; i < len; i++) {
            const index = pag * limit - limit + i + 1;
            const row = rows[i];
            const channelName = ctx.client.guilds.cache.get(guildId)?.channels.cache.get(row.id)?.name;
            const info = { channelName, ...row };
            ctx.setEnvironmentKey(positionVar || "", index);
            ctx.setEnvironmentKey(valueVar || "", info);
            if (!code) {
                elements.push(`${index}. ${channelName} ~ ${row.value}`);
                continue;
            }
            const execution = await this["resolveCode"](ctx, code);
            if (execution.value)
                elements.push(execution.value);
        }
        return this.success(elements.join(sep || "\n"));
    },
});
//# sourceMappingURL=channelLeaderboard.js.map