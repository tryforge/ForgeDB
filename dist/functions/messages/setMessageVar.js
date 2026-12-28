"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const forgescript_1 = require("@tryforge/forgescript");
const structures_1 = require("../../structures");
exports.default = new forgescript_1.NativeFunction({
    name: "$setMessageVar",
    version: "2.0.0",
    description: "Sets a message's value in a variable",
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
            name: "message ID",
            description: "The ID of the message",
            rest: false,
            type: forgescript_1.ArgType.String,
            required: false,
        },
    ],
    async execute(ctx, [name, value, messageId]) {
        const id = messageId || ctx.message?.id;
        if (id)
            await structures_1.DataBase.set({ type: "message", name, id, value });
        return this.success();
    },
});
//# sourceMappingURL=setMessageVar.js.map