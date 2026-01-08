import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Property } from 'src/entites/property.entity';
import { CreatePropertyDto } from './dto/createProperty.dto';
import { Repository } from 'typeorm';
import { UpdatePorpertyDto } from './dto/updateProperty.dto';
import { PaginationDto } from './dto/pagination.dto';
import { DEFAUTL_PAGE_SIZE } from 'src/utills/constant';

@Injectable()
export class PropertyService {
    constructor(
        @InjectRepository(Property)
        private readonly propertyRepository: Repository<Property>,
    ) { }
    async findAll(paginationDto: PaginationDto) {
        return this.propertyRepository.find({
            skip: paginationDto.offset,
            take: paginationDto.limit ?? DEFAUTL_PAGE_SIZE
        })
    }
    async create(dto: CreatePropertyDto) {
        const newProperty = this.propertyRepository.create(dto)

        return await this.propertyRepository.save(newProperty)
    }
    async findOne(id: number) {
        const property = await this.propertyRepository.findOne({ where: { id } });

        if (!property) {

            throw new NotFoundException(`Property ID ${id} don't found`);
        }
        return property;
    }
    async update(id: number, dto: UpdatePorpertyDto) {
        const property = await this.findOne(id);
        if (!property) {
            throw new NotFoundException(`Property ID ${id} don't found`);
        }
        const mergedProperty = this.propertyRepository.merge(property, dto)

        return this.propertyRepository.save(mergedProperty);
    }
    async delete(id: number) {
        const property = await this.findOne(id);
        if (!property) {
            throw new NotFoundException(`Property ID ${id} doesn't found`)
        }
        return this.propertyRepository.delete(id)
    }
}
