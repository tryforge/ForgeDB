"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const forgescript_1 = require("@tryforge/forgescript");
const structures_1 = require("../../structures");
exports.default = new forgescript_1.NativeFunction({
    name: "$getUserCooldownTime",
    version: "2.0.0",
    description: "Retrieves current cooldown time in ms for a user",
    output: forgescript_1.ArgType.Number,
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "name",
            description: "The name of the user cooldown",
            rest: false,
            type: forgescript_1.ArgType.String,
            required: true,
        },
        {
            name: "user ID",
            description: "The user id to get its cooldown",
            rest: false,
            type: forgescript_1.ArgType.User,
            required: false,
        },
    ],
    async execute(ctx, [name, user]) {
        return this.success((await structures_1.DataBase.cdTimeLeft(structures_1.DataBase.make_cdIdentifier({
            name,
            id: user?.id ?? ctx.user?.id
        }))).left);
    },
});
//# sourceMappingURL=getUserCooldownTime.js.map