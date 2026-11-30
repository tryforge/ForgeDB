"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
exports.Context = void 0;
const forgescript_1 = require("@tryforge/forgescript");
class Context extends forgescript_1.Context {
    runtime;
    constructor(runtime) {
        super(runtime);
        this.runtime = runtime;
    }
}
exports.Context = Context;
//# sourceMappingURL=Context.js.map