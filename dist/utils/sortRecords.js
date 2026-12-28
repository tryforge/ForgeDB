"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
exports.sortRecords = sortRecords;
const types_1 = require("../types");
const collator = new Intl.Collator(undefined, { numeric: true, sensitivity: "base" });
const isNumeric = (v) => v.trim() !== "" && Number.isFinite(Number(v));
function compareValues(a, b, asc) {
    const aNum = isNumeric(a);
    const bNum = isNumeric(b);
    if (aNum !== bNum)
        return aNum ? -1 : 1;
    const result = aNum
        ? Number(a) - Number(b)
        : collator.compare(a, b);
    return asc ? result : -result;
}
function sortRecords(rows, sortType) {
    return rows.sort((x, y) => compareValues(x.value, y.value, sortType === types_1.SortType.asc));
}
//# sourceMappingURL=sortRecords.js.map