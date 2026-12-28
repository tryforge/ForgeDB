/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import type { Context } from "@tryforge/forgescript"
import type { BaseChannel } from "discord.js"

export function resolveChannel(ctx: Context, channel?: BaseChannel | null) {
    const chan = channel ?? ctx.channel
    if (!chan) return null
    return {
        id: chan.id,
        guildId: "guildId" in chan ? chan.guildId : undefined,
    }
}