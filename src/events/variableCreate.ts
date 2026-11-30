/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { Interpreter } from "@tryforge/forgescript"
import { DBEventHandler } from "../handlers/DBEventHandler"
import { Context } from "../structures"
import { ForgeDB } from ".."

export default new DBEventHandler({
    name: "variableCreate",
    version: "2.0.0",
    description: "This event is triggered when a new variable is created",
    listener({ data }) {
        const commands = this.getExtension(ForgeDB, true).commands.get("variableCreate")

        for (const command of commands) {
            const ctx = new Context({
                obj: {},
                command,
                client: this,
                states: {
                    recordData: {
                        new: data
                    }
                },
                data: command.compiled.code,
            })

            Interpreter.run(ctx)
        }
    },
})
