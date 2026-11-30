"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const forgescript_1 = require("@tryforge/forgescript");
const DBEventHandler_1 = require("../handlers/DBEventHandler");
const structures_1 = require("../structures");
const __1 = require("..");
exports.default = new DBEventHandler_1.DBEventHandler({
    name: "variableUpdate",
    version: "2.0.0",
    description: "This event is triggered when a variable is updated",
    listener({ newData, oldData }) {
        const commands = this.getExtension(__1.ForgeDB, true).commands.get("variableUpdate");
        for (const command of commands) {
            const ctx = new structures_1.Context({
                obj: {},
                command,
                client: this,
                states: {
                    recordData: {
                        new: newData,
                        old: oldData
                    }
                },
                data: command.compiled.code,
            });
            forgescript_1.Interpreter.run(ctx);
        }
    },
});
//# sourceMappingURL=variableUpdate.js.map