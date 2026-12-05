/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { SortType } from "../types"

const isNumeric = (v: string) => v.trim() !== "" && Number.isFinite(Number(v))

function compareValues(a: string, b: string, asc: boolean): number {
    const aNum = isNumeric(a)
    const bNum = isNumeric(b)

    if (aNum !== bNum) return aNum ? -1 : 1

    const result = aNum
        ? Number(a) - Number(b)
        : a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" })

    return asc ? result : -result
}

export function sortRecords<T extends { value: string }>(rows: T[], sortType?: SortType | null): T[] {
    return rows.sort((x, y) => compareValues(x.value, y.value, sortType === SortType.asc))
}