/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { Context as BaseContext } from "@tryforge/forgescript"
import type { IExtendedRunnable } from "../types"

export class Context extends BaseContext {
    public constructor(public readonly runtime: IExtendedRunnable) {
        super(runtime)
    }

    public override get obj() {
        return this.runtime.obj
    }

    public get extendedStates() {
        return this.runtime.states
    }
}