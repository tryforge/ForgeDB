"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const forgescript_1 = require("@tryforge/forgescript");
const types_1 = require("../../types");
exports.default = new forgescript_1.NativeFunction({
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
            type: forgescript_1.ArgType.Enum,
            enum: types_1.RecordProperty,
            required: true,
        },
    ],
    output: forgescript_1.ArgType.Unknown,
    execute(ctx, [prop]) {
        return this.success(ctx.extendedStates?.recordData?.new?.[prop]);
    },
});
//# sourceMappingURL=newData.js.map