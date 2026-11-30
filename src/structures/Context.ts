/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { Context as BaseContext } from "@tryforge/forgescript"
import type { ExtendedStates, IExtendedRunnable } from "../types"

export class Context extends BaseContext {
    public constructor(public readonly runtime: IExtendedRunnable) {
        super(runtime)
    }
}

declare module "@tryforge/forgescript" {
    interface Context {
        extendedStates?: ExtendedStates
    }
}