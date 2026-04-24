import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  findAll(): Promise<User[]> {
    return this.usersRepository.find({ relations: ['products'] });
  }

  findOne(id: number): Promise<User | null> {
    return this.usersRepository.findOne({ where: { id }, relations: ['products'] });
  }

  async remove(id: number): Promise<void> {
    await this.usersRepository.delete(id);
  }

  findByEmail(email: string): Promise<User | null> {
    return this.usersRepository
      .createQueryBuilder('user')
      .addSelect('user.password')
      .where('user.email = :email', { email })
      .getOne();
  }

  create(user: Partial<User>): Promise<User> {
    const u = this.usersRepository.create(user);
    return this.usersRepository.save(u);
  }
}
