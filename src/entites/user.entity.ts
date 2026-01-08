import { BeforeInsert, Column, CreateDateColumn, Entity, JoinTable, ManyToMany, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Property } from "./property.entity";
import * as bcrypt from 'bcryptjs';

@Entity()
export class User {

    @PrimaryGeneratedColumn()
    id: number

    @Column()
    firstName: string;

    @Column()
    lastName: string;


    @Column()
    email: string;

    @Column({nullable:true})
    password:string;


    @Column()
    avatarUrl: string;

    @Column({nullable:true,type:"text"})
    hashedRefreshToken:string | null;

    @CreateDateColumn()
    createdAt: Date;


    @OneToMany(() => Property, property => property.user)
    properties: Property[];


    @ManyToMany(() => Property, property => property.LikedByUsers)
    @JoinTable({ name: 'user_liked_properties' })
    likedProperties: Property[];

    @BeforeInsert()
    hashPassword(){
         if (!this.password) return;
        this.password=bcrypt.hashSync(this.password,10);
    }
}