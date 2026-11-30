"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const forgescript_1 = require("@tryforge/forgescript");
const structures_1 = require("../../structures");
exports.default = new forgescript_1.NativeFunction({
    name: "$deleteUserVar",
    version: "2.0.0",
    description: "Deletes a value from a user variable",
    unwrap: true,
    brackets: true,
    args: [
        {
            name: "name",
            description: "The name of the variable",
            rest: false,
            type: forgescript_1.ArgType.String,
            required: true,
        },
        {
            name: "user ID",
            description: "The ID of the user",
            rest: false,
            type: forgescript_1.ArgType.User,
            required: false,
        },
    ],
    async execute(ctx, [name, user]) {
        const id = user?.id ?? ctx.user?.id;
        if (id)
            await structures_1.DataBase.delete({ type: "user", name, id });
        return this.success();
    },
});
//# sourceMappingURL=deleteUserVar.js.map