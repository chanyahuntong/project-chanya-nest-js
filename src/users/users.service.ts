import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UserEntity } from './entities/user.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(UserEntity)
    private readonly userRepository: Repository<UserEntity>,
  ) {}

  async create(createUserDto: CreateUserDto) {
    const dataUser = this.userRepository.create(createUserDto);
    const result = await this.userRepository.save(dataUser);
    return result;
  }


  findAll() {
    return this.userRepository.find();
  }

  async findOne(id: number) {
    const dataUserId = await this.userRepository.findOneBy({ id });
    return dataUserId;
  }


  async update(id: number, updateUserDto: UpdateUserDto) {
    await this.userRepository.update(id, updateUserDto);
    const dataUserUpdate = await this.userRepository.findOneBy({ id });
    return dataUserUpdate;
  }


  remove(id: number) {
    return this.userRepository.delete(id);
  }

}
