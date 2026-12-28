import { type ForgeClient } from "@tryforge/forgescript";
import { type AutoCleanTarget } from "../types";
export declare class DBAutoCleanHandler {
    constructor(client: ForgeClient, option?: AutoCleanTarget[] | boolean);
    private _cleanChannel;
    private _clean;
    private _run;
}
//# sourceMappingURL=DBAutoCleanHandler.d.ts.map