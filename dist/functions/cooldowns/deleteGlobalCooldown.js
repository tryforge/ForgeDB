"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const forgescript_1 = require("@tryforge/forgescript");
const structures_1 = require("../../structures");
exports.default = new forgescript_1.NativeFunction({
    name: "$deleteGlobalCooldown",
    version: "2.0.0",
    description: "Deletes an existing global cooldown",
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "name",
            description: "The name of the global cooldown to delete",
            rest: false,
            type: forgescript_1.ArgType.String,
            required: true,
        },
    ],
    async execute(_ctx, [name]) {
        await structures_1.DataBase.cdDelete(structures_1.DataBase.make_cdIdentifier({ name }));
        return this.success();
    },
});
//# sourceMappingURL=deleteGlobalCooldown.js.map