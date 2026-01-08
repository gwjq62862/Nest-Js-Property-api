import { getPgConfig } from "../../db.config";
import { DataSource, DataSourceOptions } from "typeorm";
import { runSeeders, SeederOptions } from "typeorm-extension";
import { MainSeed } from "./main.seed";
import 'dotenv/config'; 
import "./user.factory";
import "./property.factory";
import "./property-feature.factory";

(async () => {
    const options: DataSourceOptions & SeederOptions = {
        ...getPgConfig(),

        factories: [__dirname + "/**/*.factory{.ts,.js}"],
        seeds: [MainSeed]
    };

    const dataSource = new DataSource(options);
    await dataSource.initialize();

    await runSeeders(dataSource);

    console.log(" SEEDING COMPLETE!");
    await dataSource.destroy();
})();
