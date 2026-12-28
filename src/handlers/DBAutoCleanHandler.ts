/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { type ForgeClient, Logger } from "@tryforge/forgescript"
import { DefaultAutoCleanTargets, type AutoCleanTarget, type Cooldown, type RecordFilter } from "../types"
import { DataBase } from "../structures"

export class DBAutoCleanHandler {
    public constructor(client: ForgeClient, option?: AutoCleanTarget[] | boolean) {
        if (!option) return
        const targets = new Set<AutoCleanTarget>(option === true ? DefaultAutoCleanTargets : option)

        if (targets.has("guildDelete")) {
            client.on("guildDelete", (guild) => this._run("guildDelete", () => this._clean(
                [{ type: "guild", id: guild.id }, { guildId: guild.id }],
                (cd) => cd.id === guild.id || cd.name.endsWith(`-${guild.id}`)
            )))
        }

        if (targets.has("channelDelete")) {
            client.on("channelDelete", (channel) => this._run("channelDelete", () => this._cleanChannel(channel.id)))
        }

        if (targets.has("threadDelete")) {
            client.on("threadDelete", (thread) => this._run("threadDelete", () => this._cleanChannel(thread.id)))
        }

        if (targets.has("roleDelete")) {
            client.on("roleDelete", (role) => this._run("roleDelete", () => this._clean(
                [{ type: "role", id: role.id }]
            )))
        }

        if (targets.has("messageDelete")) {
            client.on("messageDelete", (message) => this._run("messageDelete", () => this._clean(
                [{ type: "message", id: message.id }]
            )))
            client.on("messageDeleteBulk", (messages) => this._run("messageDeleteBulk", () => this._clean(
                [...messages.keys()].map((id) => ({ type: "message", id }))
            )))
        }

        if (targets.has("memberRemove")) {
            client.on("guildMemberRemove", (member) => this._run("memberRemove", () => this._clean(
                [{ type: "member", id: member.id, guildId: member.guild.id }],
                (cd) => cd.id === member.id && cd.name.endsWith(`-${member.guild.id}`)
            )))
        }
    }

    private _cleanChannel(id: string) {
        return this._clean([{ type: "channel", id }], (cd) => cd.id === id)
    }

    private async _clean(filters: RecordFilter[], cooldowns?: (cd: Cooldown) => boolean) {
        for (const filter of filters) await DataBase.deleteWhere(filter)
        if (cooldowns) await DataBase.cdClean(cooldowns)
    }

    private _run(source: string, job: () => Promise<unknown>) {
        job().catch((error) => Logger.error(`[ForgeDB] AutoClean ${source} failed:`, error))
    }
}