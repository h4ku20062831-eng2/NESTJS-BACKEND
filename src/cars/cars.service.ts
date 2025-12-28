import { Injectable, NotFoundException } from '@nestjs/common';
import { Cars } from './interfaces/car.interface';
import { v4 as uuid } from 'uuid'

@Injectable()
export class CarsService {

    private cars: Cars[] = [
        {
            id: uuid(),
            brand: 'Honda',
            model: 'Civic'
        },

        {
            id: uuid(),
            brand: 'Toyota',
            model: 'Corolla'
        },

        {
            id: uuid(),
            brand: 'Jeep',
            model: 'Cheeroke'
        }

    ]

    findAll() {
        return this.cars
    }

    post(dto: Cars[]) {
        
    }


    findOne(id: string) {
        const car = this.cars.find(cars => cars.id === id)

        if (!car) {
            throw new NotFoundException();
        } 

        return car
    }


}
