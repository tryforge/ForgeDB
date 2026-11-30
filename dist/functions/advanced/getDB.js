"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const forgescript_1 = require("@tryforge/forgescript");
const structures_1 = require("../../structures");
exports.default = new forgescript_1.NativeFunction({
    name: "$getDB",
    version: "1.0.0",
    description: "Returns all stored identifiers in the database",
    aliases: ["$getDataBase", "$getRecords"],
    unwrap: false,
    output: forgescript_1.ArgType.Json,
    async execute(_ctx) {
        return this.successJSON(await structures_1.DataBase.getAll());
    },
});
//# sourceMappingURL=getDB.js.map