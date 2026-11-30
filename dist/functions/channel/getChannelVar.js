"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const forgescript_1 = require("@tryforge/forgescript");
const structures_1 = require("../../structures");
const __1 = require("../..");
const resolveChannel_1 = __importDefault(require("../../utils/resolveChannel"));
exports.default = new forgescript_1.NativeFunction({
    name: "$getChannelVar",
    version: "2.0.0",
    description: "Retrieves the value of a variable associated with a channel",
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "name",
            description: "The name of the variable to query",
            rest: false,
            type: forgescript_1.ArgType.String,
            required: true,
        },
        {
            name: "channel ID",
            description: "The channel for which to retrieve the variable value",
            rest: false,
            type: forgescript_1.ArgType.Channel,
            required: false,
        },
        {
            name: "default",
            description: "The default value to return if the identifier doesn't exist in the variable",
            rest: false,
            required: false,
            type: forgescript_1.ArgType.String,
        },
    ],
    output: forgescript_1.ArgType.Unknown,
    async execute(ctx, [name, channel, def]) {
        const obj = (0, resolveChannel_1.default)(ctx, channel);
        if (!obj)
            return this.success();
        const data = await structures_1.DataBase.get({ type: "channel", name, ...obj }).then((x) => x?.value);
        if (data === null || data === undefined) {
            if (def)
                return this.successJSON(def);
            else if (__1.ForgeDB.defaults && name in __1.ForgeDB.defaults) {
                const defData = __1.ForgeDB.defaults[name];
                if (typeof defData === "object" && defData !== null && "functions" in defData) {
                    const d = defData;
                    // Run
                    const result = await forgescript_1.Interpreter.run(ctx.clone({
                        data: d,
                        allowTopLevelReturn: true,
                        doNotSend: true,
                        redirectErrorsToConsole: true,
                    }));
                    return result === null ? this.stop() : this.successJSON(result);
                }
                else
                    return this.successJSON(defData);
            }
        }
        return this.successJSON(data);
    },
});
//# sourceMappingURL=getChannelVar.js.map