import { Faker } from "@faker-js/faker";
import { PropertyFeature } from "../entites/property-feature.entity";
import { setSeederFactory } from "typeorm-extension";





export default setSeederFactory(PropertyFeature, (faker:Faker) => {
    const feature = new PropertyFeature();
    feature.bedRooms = faker.number.int({ min: 1, max: 5 });
    feature.bathRooms = faker.number.int({ min: 1, max: 4 });
    feature.parkingSpots = faker.number.int({ min: 0, max: 3 });
    feature.area = faker.number.int({ min: 500, max: 5000 });
    feature.hasSwimmingPool = faker.datatype.boolean();
    feature.hasGardenYard = faker.datatype.boolean();
    feature.hasBalcony = faker.datatype.boolean();

    return feature;
});