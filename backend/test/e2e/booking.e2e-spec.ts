import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from '../../src/app.module';

describe('BookingController (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  it('/bookings (POST) - Success', () => {
    return request(app.getHttpServer())
      .post('/bookings')
      .send({
        barberId: 'uuid-here',
        serviceId: 'uuid-here',
        startTime: new Date().toISOString(),
      })
      .expect(201);
  });

  it('/bookings (POST) - Unauthorized', () => {
    return request(app.getHttpServer())
      .post('/bookings')
      .send({})
      .expect(401);
  });

  afterAll(async () => {
    await app.close();
  });
});