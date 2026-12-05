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
    type: ArgType.Guild;
    required: false;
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
    type: ArgType.Number;
    default: number;
}, {
    name: string;
    description: string;
    rest: false;
    type: ArgType.Number;
    default: number;
}, {
    name: string;
    description: string;
    rest: false;
    type: ArgType.String;
}, {
    name: string;
    description: string;
    rest: false;
    required: false;
    type: ArgType.String;
}, {
    name: string;
    description: string;
    required: false;
    rest: false;
    type: ArgType.String;
}, {
    name: string;
    description: string;
    rest: false;
    type: ArgType.String;
    required: false;
}], false, true>;
export default _default;
//# sourceMappingURL=channelLeaderboard.d.ts.map