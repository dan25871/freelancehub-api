import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Service } from './entities/service.entity';
import { CreateServiceDto } from './dto/create-service.dto';

@Injectable()
export class ServicesService {
  constructor(
    @InjectRepository(Service)
    private servicesRepository: Repository<Service>,
  ) {}

  create(dto: CreateServiceDto, userId: number) {
    const service = this.servicesRepository.create({
      ...dto,
      provider: { id: userId } as any,
    });
    return this.servicesRepository.save(service);
  }

  async findAllPublic() {
    const services = await this.servicesRepository.find();
    return services.map((s) => ({
      id: s.id,
      title: s.title,
      category: s.category,
      price: s.price,
      provider: s.provider?.name,
    }));
  }
}
