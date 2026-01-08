import { Faker } from "@faker-js/faker";
import { Property } from "../entites/property.entity";
import { setSeederFactory } from "typeorm-extension";




export default setSeederFactory(Property, (faker: Faker) => {
    const property = new Property();
    property.description = faker.lorem.paragraph();

    property.name = faker.lorem.words({ min: 2, max: 5 });
    property.price = faker.number.int({ min: 5000, max: 50000 });
    return property;
});