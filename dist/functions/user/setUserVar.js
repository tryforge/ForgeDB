"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const forgescript_1 = require("@tryforge/forgescript");
const structures_1 = require("../../structures");
exports.default = new forgescript_1.NativeFunction({
    name: "$setUserVar",
    version: "2.0.0",
    description: "Sets a user's value in a variable",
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
            description: "The value to set",
            rest: false,
            required: true,
            type: forgescript_1.ArgType.String,
        },
        {
            name: "user ID",
            description: "The user id of the variable",
            rest: false,
            type: forgescript_1.ArgType.User,
            required: false,
        },
    ],
    async execute(ctx, [name, value, user]) {
        const id = user?.id ?? ctx.user?.id;
        if (id)
            await structures_1.DataBase.set({ type: "user", name, id, value });
        return this.success();
    },
});
//# sourceMappingURL=setUserVar.js.map