"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
exports.resolveChannel = resolveChannel;
function resolveChannel(ctx, channel) {
    const chan = channel ?? ctx.channel;
    if (!chan)
        return null;
    return {
        id: chan.id,
        guildId: "guildId" in chan ? chan.guildId : undefined,
    };
}
//# sourceMappingURL=resolveChannel.js.map