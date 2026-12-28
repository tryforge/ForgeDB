import { Context as BaseContext } from "@tryforge/forgescript";
import type { IExtendedRunnable } from "../types";
export declare class Context extends BaseContext {
    readonly runtime: IExtendedRunnable;
    constructor(runtime: IExtendedRunnable);
    get obj(): import("../types").ExtendedSendable;
    get extendedStates(): import("../types").ExtendedStates | undefined;
}
//# sourceMappingURL=Context.d.ts.map