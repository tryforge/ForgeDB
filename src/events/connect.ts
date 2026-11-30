/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { Interpreter } from "@tryforge/forgescript"
import { DBEventHandler } from "../handlers/DBEventHandler"
import { ForgeDB } from ".."

export default new DBEventHandler({
    name: "connect",
    version: "2.0.0",
    description: "This event is triggered when ForgeDB is connected with ForgeScript",
    listener() {
        const commands = this.getExtension(ForgeDB, true).commands.get("connect")

        for (const command of commands) {
            Interpreter.run({
                obj: {},
                client: this,
                command,
                data: command.compiled.code,
            })
        }
    },
})
