import { faker } from "@faker-js/faker";

import { Property } from "../entites/property.entity";
import { User } from "../entites/user.entity";
import { PropertyFeature } from "../entites/property-feature.entity";
import { DataSource } from "typeorm";
import { Seeder, SeederFactoryManager } from "typeorm-extension";

export class MainSeed implements Seeder {
    public async run(
        dataSource: DataSource,
        factoryManager: SeederFactoryManager
    ): Promise<void> {
        const userFactory = factoryManager.get(User);
        const propertyFactory = factoryManager.get(Property)
        const featureFactory = factoryManager.get(PropertyFeature);
        const users = await userFactory.saveMany(20)



        const properties = await Promise.all(
            Array(50).fill(null).map(async () => {
                const property = await propertyFactory.make();
                const feature = await featureFactory.make();

                property.user = faker.helpers.arrayElement(users);
                property.propertyFeature = feature;

                return propertyFactory.save(property);
            })
        );
    }
}