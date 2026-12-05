"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
exports.pageCount = pageCount;
function pageCount(total, perPage, decimals) {
    const size = perPage && Number.isFinite(perPage) && perPage > 0 ? perPage : 1;
    const pages = total / size;
    return decimals ? pages : Math.ceil(pages);
}
//# sourceMappingURL=pageCount.js.map