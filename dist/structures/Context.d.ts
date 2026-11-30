import { Context as BaseContext } from "@tryforge/forgescript";
import type { ExtendedStates, IExtendedRunnable } from "../types";
export declare class Context extends BaseContext {
    readonly runtime: IExtendedRunnable;
    constructor(runtime: IExtendedRunnable);
}
declare module "@tryforge/forgescript" {
    interface Context {
        extendedStates?: ExtendedStates;
    }
}
//# sourceMappingURL=Context.d.ts.map