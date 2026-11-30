/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { generateMetadata } from "@tryforge/forgescript"
import { ForgeDBEventHandlerName } from "."

generateMetadata(
    `${__dirname}/functions`,
    "functions",
    ForgeDBEventHandlerName,
    undefined,
    undefined,
    `${__dirname}/events`
)