import { Column, Entity, JoinColumn, ManyToMany, ManyToOne, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { PropertyFeature } from "./property-feature.entity";
import { User } from "./user.entity";

@Entity()
export class Property {
    @PrimaryGeneratedColumn()
    id: number

    @Column()
    name: string;

    @Column()
    description: string;

    @Column({ default: 0 })
    price: number;


    @OneToOne(() => PropertyFeature, feature => feature.property, {
        cascade: true,

    })
    @JoinColumn()
    propertyFeature: PropertyFeature;


    @ManyToOne(() => User, user => user.properties,{onDelete:'CASCADE'})
    user: User;

     @ManyToMany(()=>User,user=>user.likedProperties)
    LikedByUsers:User[]
}