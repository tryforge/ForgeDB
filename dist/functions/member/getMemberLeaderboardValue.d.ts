import { ArgType, NativeFunction } from "@tryforge/forgescript";
import { SortType } from "../../types";
declare const _default: NativeFunction<[{
    name: string;
    description: string;
    rest: false;
    type: ArgType.String;
    required: true;
}, {
    name: string;
    description: string;
    rest: false;
    type: ArgType.Enum;
    enum: typeof SortType;
}, {
    name: string;
    description: string;
    rest: false;
    type: ArgType.String;
    required: false;
}, {
    name: string;
    description: string;
    rest: false;
    type: ArgType.Guild;
    required: false;
}], true, true>;
export default _default;
//# sourceMappingURL=getMemberLeaderboardValue.d.ts.map