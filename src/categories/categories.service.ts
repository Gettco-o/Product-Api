import { Injectable, Logger, NotFoundException, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Category } from './entities/category.entity';

@Injectable()
export class CategoriesService implements OnModuleInit {
  private readonly logger = new Logger(CategoriesService.name);

  constructor(
    @InjectRepository(Category)
    private readonly categoriesRepository: Repository<Category>,
  ) {}

  async onModuleInit(): Promise<void> {
    await this.seedDefaultsIfEmpty();
  }

  findAll(): Promise<Category[]> {
    return this.categoriesRepository.find({
      order: { name: 'ASC' },
    });
  }

  async findOne(id: number): Promise<Category> {
    const category = await this.categoriesRepository.findOne({ where: { id } });
    if (!category) {
      throw new NotFoundException(`Category with id ${id} not found`);
    }

    return category;
  }

  private async seedDefaultsIfEmpty(): Promise<void> {
    const count = await this.categoriesRepository.count();
    if (count > 0) {
      return;
    }

    const defaultCategories = this.categoriesRepository.create([
      {
        name: 'Electronics',
        description: 'Phones, laptops, accessories, and other electronic devices.',
      },
      {
        name: 'Fashion',
        description: 'Clothing, footwear, and personal style essentials.',
      },
      {
        name: 'Home & Kitchen',
        description: 'Furniture, decor, appliances, and kitchen items.',
      },
      {
        name: 'Beauty & Personal Care',
        description: 'Skincare, grooming, cosmetics, and wellness products.',
      },
    ]);

    await this.categoriesRepository.save(defaultCategories);
    this.logger.log(`Seeded ${defaultCategories.length} default categories`);
  }
}
