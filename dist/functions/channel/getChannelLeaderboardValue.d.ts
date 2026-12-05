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
    default: string;
}, {
    name: string;
    description: string;
    rest: false;
    type: ArgType.Channel;
    required: false;
}], true, true>;
export default _default;
//# sourceMappingURL=getChannelLeaderboardValue.d.ts.map