"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const forgescript_1 = require("@tryforge/forgescript");
const structures_1 = require("../../structures");
exports.default = new forgescript_1.NativeFunction({
    name: "$deleteGuildCooldown",
    version: "2.0.0",
    description: "Deletes an existing guild cooldown",
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "name",
            description: "The name of the guild cooldown",
            rest: false,
            type: forgescript_1.ArgType.String,
            required: true,
        },
        {
            name: "guild ID",
            description: "The guild to delete the cooldown from",
            rest: false,
            type: forgescript_1.ArgType.Guild,
            required: false,
        },
    ],
    async execute(ctx, [name, guild]) {
        await structures_1.DataBase.cdDelete(structures_1.DataBase.make_cdIdentifier({ name, id: guild?.id ?? ctx.guild?.id }));
        return this.success();
    },
});
//# sourceMappingURL=deleteGuildCooldown.js.map