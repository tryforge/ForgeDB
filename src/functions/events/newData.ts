/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "@tryforge/forgescript"
import { RecordProperty } from "../../types"

export default new NativeFunction({
    name: "$newData",
    version: "2.0.0",
    description: "Retrieves new data from an event whose context was a record instance",
    aliases: ["$data"],
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "property",
            description: "The property to return",
            rest: false,
            type: ArgType.Enum,
            enum: RecordProperty,
            required: true,
        },
    ],
    output: ArgType.Unknown,
    execute(ctx, [prop]) {
        return this.success(ctx.extendedStates?.recordData?.new?.[prop])
    },
})
