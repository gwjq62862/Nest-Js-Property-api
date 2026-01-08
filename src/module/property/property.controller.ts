import { Body, Controller, Delete, Get, Param, Post, Put, Query } from '@nestjs/common';
import { PropertyService } from './property.service';
import { CreatePropertyDto } from './dto/createProperty.dto';
import { UpdatePorpertyDto } from './dto/updateProperty.dto';
import { PaginationDto } from './dto/pagination.dto';

@Controller('property')
export class PropertyController {
    constructor(private propertyService: PropertyService){}
    @Post()
    async create(@Body() dto:CreatePropertyDto){
        return this.propertyService.create(dto)
    }

    @Get()
    async findAll(@Query() paginationDto: PaginationDto) {
        return this.propertyService.findAll(paginationDto)
    }

    @Get(":id")
    async findONe(@Param("id") id:number){
        return this.propertyService.findOne(id)
    }

    @Put(":id")
    async update(@Param('id') id:number,@Body() dto:UpdatePorpertyDto) {
        return this.propertyService.update(id,dto)
    }

    @Delete(":id")
    async delete(@Param("id") id:number) {
        return this.propertyService.delete(id)
    }
}
