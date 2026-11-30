"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
exports.DBCommandManager = void 0;
const forgescript_1 = require("@tryforge/forgescript");
const __1 = require("..");
class DBCommandManager extends forgescript_1.BaseCommandManager {
    handlerName = __1.ForgeDBEventHandlerName;
}
exports.DBCommandManager = DBCommandManager;
//# sourceMappingURL=DBCommandManager.js.map