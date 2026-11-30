"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = default_1;
function default_1(ctx, channel) {
    const ch = channel ?? ctx.channel;
    if (!ch)
        return null;
    return {
        id: ch.id,
        guildId: "guildId" in ch ? ch.guildId : undefined,
    };
}
//# sourceMappingURL=resolveChannel.js.map