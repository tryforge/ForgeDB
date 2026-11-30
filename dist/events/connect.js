"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const forgescript_1 = require("@tryforge/forgescript");
const DBEventHandler_1 = require("../handlers/DBEventHandler");
const __1 = require("..");
exports.default = new DBEventHandler_1.DBEventHandler({
    name: "connect",
    version: "2.0.0",
    description: "This event is triggered when ForgeDB is connected with ForgeScript",
    listener() {
        const commands = this.getExtension(__1.ForgeDB, true).commands.get("connect");
        for (const command of commands) {
            forgescript_1.Interpreter.run({
                obj: {},
                client: this,
                command,
                data: command.compiled.code,
            });
        }
    },
});
//# sourceMappingURL=connect.js.map