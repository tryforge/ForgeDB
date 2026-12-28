/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "@tryforge/forgescript"
import { DataBase } from "../../structures"

export default new NativeFunction({
    name: "$subGlobalVar",
    version: "3.0.0",
    description: "Subtracts the amount from an existing global variable, returns new value",
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "name",
            description: "The name of the variable",
            required: true,
            rest: false,
            type: ArgType.String,
        },
        {
            name: "amount",
            description: "The amount to subtract",
            required: true,
            rest: false,
            type: ArgType.Number,
        },
    ],
    output: ArgType.Number,
    async execute(ctx, [name, amount]) {
        const result = await DataBase.updateNumeric(
            ctx,
            { type: "custom", name },
            (value) => value - amount
        ).catch(ctx.noop)

        return result === null ? this.stop() : this.success(result)
    },
})