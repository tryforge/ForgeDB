"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
exports.DBAutoCleanHandler = void 0;
const forgescript_1 = require("@tryforge/forgescript");
const types_1 = require("../types");
const structures_1 = require("../structures");
class DBAutoCleanHandler {
    constructor(client, option) {
        if (!option)
            return;
        const targets = new Set(option === true ? types_1.DefaultAutoCleanTargets : option);
        if (targets.has("guildDelete")) {
            client.on("guildDelete", (guild) => this._run("guildDelete", () => this._clean([{ type: "guild", id: guild.id }, { guildId: guild.id }], (cd) => cd.id === guild.id || cd.name.endsWith(`-${guild.id}`))));
        }
        if (targets.has("channelDelete")) {
            client.on("channelDelete", (channel) => this._run("channelDelete", () => this._cleanChannel(channel.id)));
        }
        if (targets.has("threadDelete")) {
            client.on("threadDelete", (thread) => this._run("threadDelete", () => this._cleanChannel(thread.id)));
        }
        if (targets.has("roleDelete")) {
            client.on("roleDelete", (role) => this._run("roleDelete", () => this._clean([{ type: "role", id: role.id }])));
        }
        if (targets.has("messageDelete")) {
            client.on("messageDelete", (message) => this._run("messageDelete", () => this._clean([{ type: "message", id: message.id }])));
            client.on("messageDeleteBulk", (messages) => this._run("messageDeleteBulk", () => this._clean([...messages.keys()].map((id) => ({ type: "message", id })))));
        }
        if (targets.has("memberRemove")) {
            client.on("guildMemberRemove", (member) => this._run("memberRemove", () => this._clean([{ type: "member", id: member.id, guildId: member.guild.id }], (cd) => cd.id === member.id && cd.name.endsWith(`-${member.guild.id}`))));
        }
    }
    _cleanChannel(id) {
        return this._clean([{ type: "channel", id }], (cd) => cd.id === id);
    }
    async _clean(filters, cooldowns) {
        for (const filter of filters)
            await structures_1.DataBase.deleteWhere(filter);
        if (cooldowns)
            await structures_1.DataBase.cdClean(cooldowns);
    }
    _run(source, job) {
        job().catch((error) => forgescript_1.Logger.error(`[ForgeDB] AutoClean ${source} failed:`, error));
    }
}
exports.DBAutoCleanHandler = DBAutoCleanHandler;
//# sourceMappingURL=DBAutoCleanHandler.js.map