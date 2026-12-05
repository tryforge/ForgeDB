/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import type { Context } from "@tryforge/forgescript"
import type { BaseChannel } from "discord.js"

export function resolveChannel(ctx: Context, channel?: BaseChannel | null) {
    const ch = channel ?? ctx.channel
    if (!ch) return null
    return {
        id: ch.id,
        guildId: "guildId" in ch ? ch.guildId : undefined,
    }
}