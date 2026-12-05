/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

export function pageCount(total: number, perPage?: number | null, decimals?: boolean | null): number {
    const size = perPage && Number.isFinite(perPage) && perPage > 0 ? perPage : 1
    const pages = total / size
    return decimals ? pages : Math.ceil(pages)
}