import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from 'src/entites/user.entity';
import { Repository } from 'typeorm';

@Injectable()
export class UserService {
  constructor(@InjectRepository(User) private readonly userRepository:Repository<User> ){}
  create(createUserDto: CreateUserDto) {



    const user=this.userRepository.create(createUserDto)
    return this.userRepository.save(user);
  }

  findAll() {
    return `This action returns all user`;
  }
   findbyEmail(email:string){
    return this.userRepository.findOne({where:{email}})
   }
  findOne(id: number) {
    return this.userRepository.findOne({where:{id},select:["id","email","firstName","lastName","avatarUrl",'hashedRefreshToken',"roles"] })
  }

  update(userId:number,refreshToken:string | null) {
     return this.userRepository.update({id:userId},{hashedRefreshToken:refreshToken})
  }

  remove(id: number) {
    return this.userRepository.delete({id});
  }

}
