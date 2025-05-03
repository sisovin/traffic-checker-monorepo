import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from '../app.module';
import { AuthService } from '../auth/auth.service';
import { TrafficService } from '../traffic/traffic.service';

describe('Integration Tests', () => {
  let app: INestApplication;
  let authService: AuthService;
  let trafficService: TrafficService;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();

    authService = moduleFixture.get<AuthService>(AuthService);
    trafficService = moduleFixture.get<TrafficService>(TrafficService);
  });

  afterAll(async () => {
    await app.close();
  });

  describe('AuthController (e2e)', () => {
    it('/auth/register (POST)', async () => {
      const response = await request(app.getHttpServer())
        .post('/auth/register')
        .send({ username: 'testuser', password: 'testpass' })
        .expect(201);

      expect(response.body).toHaveProperty('id');
      expect(response.body).toHaveProperty('username', 'testuser');
    });

    it('/auth/login (POST)', async () => {
      await authService.register({ username: 'testuser', password: 'testpass' });

      const response = await request(app.getHttpServer())
        .post('/auth/login')
        .send({ username: 'testuser', password: 'testpass' })
        .expect(201);

      expect(response.body).toHaveProperty('token');
    });

    it('/auth/me (GET)', async () => {
      const user = await authService.register({ username: 'testuser', password: 'testpass' });
      const loginResponse = await authService.login(user);

      const response = await request(app.getHttpServer())
        .get('/auth/me')
        .set('Authorization', `Bearer ${loginResponse.token}`)
        .expect(200);

      expect(response.body).toHaveProperty('username', 'testuser');
    });
  });

  describe('TrafficController (e2e)', () => {
    it('/traffic/:url (GET)', async () => {
      const trafficData = { url: 'test.com', visits: 100 };
      await trafficService.refreshTrafficData(trafficData);

      const response = await request(app.getHttpServer())
        .get('/traffic/test.com')
        .expect(200);

      expect(response.body).toHaveProperty('data');
      expect(response.body.data).toHaveProperty('url', 'test.com');
      expect(response.body.data).toHaveProperty('visits', 100);
    });

    it('/traffic/refresh (POST)', async () => {
      const trafficData = { url: 'test.com', visits: 100 };

      const response = await request(app.getHttpServer())
        .post('/traffic/refresh')
        .send(trafficData)
        .expect(201);

      expect(response.body).toHaveProperty('data');
      expect(response.body.data).toHaveProperty('url', 'test.com');
      expect(response.body.data).toHaveProperty('visits', 100);
    });

    it('/traffic/history (GET)', async () => {
      const trafficData = { url: 'test.com', visits: 100 };
      await trafficService.refreshTrafficData(trafficData);

      const response = await request(app.getHttpServer())
        .get('/traffic/history')
        .expect(200);

      expect(response.body).toHaveProperty('data');
      expect(response.body.data).toBeInstanceOf(Array);
      expect(response.body.data[0]).toHaveProperty('url', 'test.com');
      expect(response.body.data[0]).toHaveProperty('visits', 100);
    });
  });
});
