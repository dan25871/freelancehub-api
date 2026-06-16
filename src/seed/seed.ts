import { NestFactory } from '@nestjs/core';
import { AppModule } from '../app.module';
import { DataSource } from 'typeorm';
import { User } from '../users/entities/user.entity';

async function seed() {
  const app = await NestFactory.createApplicationContext(AppModule);
  const dataSource = app.get(DataSource);
  const userRepo = dataSource.getRepository(User);

  const exists = await userRepo.findOne({
    where: { email: 'ana@freelancehub.com' },
  });

  if (!exists) {
    const user = userRepo.create({
      email: 'ana@freelancehub.com',
      name: 'Ana Freelancer',
      password: '123456',
    });
    await userRepo.save(user);
    console.log('Usuario seed creado: ana@freelancehub.com / 123456');
  } else {
    console.log('El usuario seed ya existe');
  }

  await app.close();
}
seed();
