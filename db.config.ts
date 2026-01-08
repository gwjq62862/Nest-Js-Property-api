
import { PostgresConnectionOptions } from "typeorm/driver/postgres/PostgresConnectionOptions.js";

export const getPgConfig = (): PostgresConnectionOptions => ({
    url: process.env.DB_STRING, // This code won't run until the function is called
    type: "postgres",
    port: 3306,
    entities: [__dirname + "/**/*.entity{.ts,.js}"],
    synchronize: true,
});
