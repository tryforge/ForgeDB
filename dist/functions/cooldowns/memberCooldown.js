"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const forgescript_1 = require("@tryforge/forgescript");
const structures_1 = require("../../structures");
exports.default = new forgescript_1.NativeFunction({
    name: "$memberCooldown",
    version: "2.0.0",
    description: "Adds a cooldown to a command for a member",
    brackets: true,
    unwrap: false,
    args: [
        {
            name: "name",
            description: "The name for this member cooldown",
            rest: false,
            type: forgescript_1.ArgType.String,
            required: true,
        },
        {
            name: "duration",
            description: "The duration of the cooldown",
            rest: false,
            type: forgescript_1.ArgType.Time,
            required: true,
        },
        {
            name: "code",
            description: "The code to execute if the cooldown is active",
            rest: false,
            type: forgescript_1.ArgType.String,
        },
        {
            name: "member ID",
            rest: false,
            description: "The member id to assign the cooldown to",
            type: forgescript_1.ArgType.User,
            required: false,
        },
        {
            name: "guild ID",
            description: "The guild of the identifier",
            rest: false,
            type: forgescript_1.ArgType.Guild,
            required: false,
        },
    ],
    async execute(ctx) {
        const code = this.data.fields[2];
        const { args, return: rt } = await this["resolveMultipleArgs"](ctx, 0, 1, 3, 4);
        if (!this["isValidReturnType"](rt))
            return rt;
        const [name, duration, member, guild] = args;
        const cooldown = await structures_1.DataBase.cdTimeLeft(structures_1.DataBase.make_cdIdentifier({
            name: `${name}-${guild?.id ?? ctx.guild?.id}`,
            id: member?.id ?? ctx.member?.id
        }));
        if (cooldown.left !== 0) {
            ctx.setEnvironmentKey("time", cooldown.left);
            const content = await this["resolveCode"](ctx, code);
            if (!this["isValidReturnType"](content))
                return content;
            ctx.container.content = content.value;
            await ctx.container.send(ctx.obj);
            return this.stop();
        }
        await structures_1.DataBase.cdAdd({
            name: `${name}-${guild?.id ?? ctx.guild?.id}`,
            id: member?.id ?? ctx.member?.id,
            duration
        });
        return this.success();
    },
});
//# sourceMappingURL=memberCooldown.js.map