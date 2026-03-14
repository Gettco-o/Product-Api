import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { User } from '../../users/entities/user.entity';

@Entity()
export class Product {
	@PrimaryGeneratedColumn()
	id!: number;

	@Column()
	name!: string;

	@Column()
	description!: string;

	@Column('decimal', { precision: 10, scale: 2 })
	price!: number;

	@Column({ default: 0 })
	stock!: number;

	@Column({ nullable: true })
	imageUrl?: string;

	@ManyToOne(() => User, (user) => user.products, { nullable: true, onDelete: 'SET NULL' })
	owner?: User;

	@CreateDateColumn()
	createdAt!: Date;

	@UpdateDateColumn()
	updatedAt!: Date;
}
