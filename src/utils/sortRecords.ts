/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { SortType } from "../types"

const isNumeric = (v: string) => v.trim() !== "" && Number.isFinite(Number(v))

function compareValues(a: string, b: string): number {
    const aNum = isNumeric(a)
    const bNum = isNumeric(b)

    if (aNum && bNum) return Number(a) - Number(b)
    if (aNum) return -1
    if (bNum) return 1
    return a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" })
}

export function sortRecords<T extends { value: string }>(rows: T[], sortType?: SortType | null): T[] {
    return rows.sort((x, y) => (
        sortType === SortType.asc
            ? compareValues(x.value, y.value)
            : compareValues(y.value, x.value)
    ))
}