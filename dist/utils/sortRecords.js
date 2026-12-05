"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
exports.sortRecords = sortRecords;
const types_1 = require("../types");
const isNumeric = (v) => v.trim() !== "" && Number.isFinite(Number(v));
function compareValues(a, b) {
    const aNum = isNumeric(a);
    const bNum = isNumeric(b);
    if (aNum && bNum)
        return Number(a) - Number(b);
    if (aNum)
        return -1;
    if (bNum)
        return 1;
    return a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" });
}
function sortRecords(rows, sortType) {
    return rows.sort((x, y) => (sortType === types_1.SortType.asc
        ? compareValues(x.value, y.value)
        : compareValues(y.value, x.value)));
}
//# sourceMappingURL=sortRecords.js.map