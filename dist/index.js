"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
exports.DataBaseManager = exports.ForgeDB = exports.ForgeDBEventHandlerName = void 0;
const forgescript_1 = require("@tryforge/forgescript");
const tiny_typed_emitter_1 = require("tiny-typed-emitter");
const structures_1 = require("./structures");
const managers_1 = require("./managers");
const package_json_1 = require("../package.json");
exports.ForgeDBEventHandlerName = "ForgeDBEvents";
class ForgeDB extends forgescript_1.ForgeExtension {
    options;
    static defaults;
    name = "forge.db";
    description = "A fast and reliable database extension for ForgeScript.";
    version = package_json_1.version;
    commands;
    emitter = new tiny_typed_emitter_1.TypedEmitter();
    constructor(options) {
        super();
        this.options = options;
    }
    init(client) {
        this.commands = new managers_1.DBCommandManager(client);
        forgescript_1.EventManager.load(exports.ForgeDBEventHandlerName, __dirname + "/events");
        this.load(__dirname + "/functions");
        new structures_1.DataBase(this.emitter, this.options).init();
        client.db = structures_1.DataBase;
        if (this.options?.events?.length)
            client.events.load(exports.ForgeDBEventHandlerName, this.options.events);
    }
    variables(rec) {
        ForgeDB.variables(rec);
    }
    static variables(rec) {
        ForgeDB.defaults = ForgeDB.compileVariables(rec);
    }
    static compileVariables(rec) {
        const obj = {};
        for (const [key, value] of Object.entries(rec)) {
            if (typeof value === "string") {
                obj[key] = forgescript_1.Compiler.compile(value);
            }
            else {
                obj[key] = value;
            }
        }
        return obj;
    }
}
exports.ForgeDB = ForgeDB;
var managers_2 = require("./managers");
Object.defineProperty(exports, "DataBaseManager", { enumerable: true, get: function () { return managers_2.DataBaseManager; } });
//# sourceMappingURL=index.js.map