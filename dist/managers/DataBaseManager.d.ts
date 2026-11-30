import { DataSource, EntitySchema, MixedList } from "typeorm";
import type { IDataBaseOptions } from "../types";
import "reflect-metadata";
export declare abstract class DataBaseManager {
    abstract database: string;
    abstract entityManager: {
        sqlite: MixedList<Function | string | EntitySchema>;
        mongodb: MixedList<Function | string | EntitySchema>;
        mysql: MixedList<Function | string | EntitySchema>;
        postgres: MixedList<Function | string | EntitySchema>;
    };
    type?: IDataBaseOptions["type"];
    static type: IDataBaseOptions["type"];
    constructor(options?: IDataBaseOptions);
    protected getDB(): Promise<DataSource>;
    private waitForConfig;
}
//# sourceMappingURL=DataBaseManager.d.ts.map