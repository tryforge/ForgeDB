import type { Context } from "@tryforge/forgescript";
import type { BaseChannel } from "discord.js";
export declare function resolveChannel(ctx: Context, channel?: BaseChannel | null): {
    id: string;
    guildId: string | undefined;
} | null;
//# sourceMappingURL=resolveChannel.d.ts.map