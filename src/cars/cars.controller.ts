import { Body, Controller, Delete, Get, Param, ParseIntPipe, ParseUUIDPipe, Patch, Post } from '@nestjs/common';
import { CarsService } from './cars.service';
import { CreateCarDto } from './dto/create-car.dto';

@Controller('cars')
export class CarsController {

    constructor(private readonly carsService: CarsService) {}

    

    @Get()
    getAllCars() {
        return this.carsService.findAll()
    }

    @Get(':id')
    getCardById(@Param('id', ParseUUIDPipe) id: string) {
        
        return this.carsService.findOne(id)
    }

    @Post()
    createCar( @Body() dto: CreateCarDto) {
        return dto;
    }
    
    @Patch(':id')
    updateCar(
        @Param('id', ParseIntPipe) id: number,
        @Body() body: any
    ) {
        return body;
    }

    @Delete(':id')
    deleteCar(
        @Param('id', ParseIntPipe) id: number,
    ) 
    {
        return {
            method: 'delete',
            id
        }
    }



}
