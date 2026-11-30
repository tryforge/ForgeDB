"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const forgescript_1 = require("@tryforge/forgescript");
const structures_1 = require("../../structures");
exports.default = new forgescript_1.NativeFunction({
    name: "$wipeDB",
    version: "2.0.8",
    description: "Wipes all the data stored in the database including cooldowns",
    aliases: ["$deleteDB", "$clearDB"],
    unwrap: false,
    async execute(_ctx) {
        await structures_1.DataBase.wipe();
        await structures_1.DataBase.cdWipe();
        return this.success();
    },
});
//# sourceMappingURL=wipeDB.js.map