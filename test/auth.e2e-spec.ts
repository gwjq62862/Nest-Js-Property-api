import { Test, TestingModule } from '@nestjs/testing';
import { ClassSerializerInterceptor, INestApplication, ValidationPipe } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from './../src/app.module';
import { DataSource } from 'typeorm';
import { Reflector } from '@nestjs/core';

describe('Auth System (e2e)', () => {
  let app: INestApplication;
  let accessToken: string;
  let refreshToken: string;
  const testUser = {
    firstName: 'Test',
    lastName: 'User',
    email: `test-${Date.now()}@example.com`,
    password: 'password123',
    avatarUrl: 'http://example.com/avatar.jpg',
  };

  beforeAll(async () => {
    jest.setTimeout(30000);
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(new ValidationPipe());
    app.useGlobalInterceptors(new ClassSerializerInterceptor(app.get(Reflector)));
    await app.init();
  }, 30000);

  afterAll(async () => {
    // Cleanup: Close app and connection
    if (app) {
      await app.close();
    }
  });

  it('/user (POST) - Register User', async () => {
    const response = await request(app.getHttpServer())
      .post('/user')
      .send(testUser)
      .expect(201);

    expect(response.body).toHaveProperty('id');
    expect(response.body.email).toBe(testUser.email);
    // Don't expect password to be returned
    expect(response.body).not.toHaveProperty('password');
  });

  it('/auth/login (POST) - Login & Get Tokens', async () => {
    const response = await request(app.getHttpServer())
      .post('/auth/login')
      .send({
        email: testUser.email, 
        password: testUser.password,
      })
      .expect(200);

    const body = response.body;
    // Controller returns { user: req.user, token: { userId, token, refreshToken } }
    // Or based on AuthController: return { user: req.user, token };
    // And AuthService.login returns { userId, token, refreshToken }
    
    expect(body).toHaveProperty('token');
    expect(body.token).toHaveProperty('token'); // Access Token
    expect(body.token).toHaveProperty('refreshToken'); // Refresh Token

    accessToken = body.token.token;
    refreshToken = body.token.refreshToken;
  });

  it('/user/profile (GET) - Access Protected Route', async () => {
    const response = await request(app.getHttpServer())
      .get('/user/profile')
      .set('Authorization', `Bearer ${accessToken}`)
      .expect(200);

    expect(response.body).toHaveProperty('email', testUser.email);
  });

  it('/user/profile (GET) - Fail without Token', async () => {
    await request(app.getHttpServer())
      .get('/user/profile')
      .expect(401);
  });

  it('/auth/refresh (POST) - Refresh Access Token', async () => {
    const response = await request(app.getHttpServer())
      .post('/auth/refresh')
      .set('Authorization', `Bearer ${refreshToken}`) // Strategy expects Bearer token
      .expect(201);

    expect(response.body).toHaveProperty('token');
    // Update access token for future requests
    accessToken = response.body.token;
  });

  it('/user/profile (GET) - Access with New Token', async () => {
    await request(app.getHttpServer())
      .get('/user/profile')
      .set('Authorization', `Bearer ${accessToken}`)
      .expect(200);
  });

  it('/auth/logout (POST) - Logout', async () => {
    await request(app.getHttpServer())
      .post('/auth/logout')
      .set('Authorization', `Bearer ${accessToken}`)
      .expect(201);
  });

  it('/auth/refresh (POST) - Fail Refresh after Logout', async () => {
    // Logout should have cleared the refresh token hash in DB
    await request(app.getHttpServer())
      .post('/auth/refresh')
      .set('Authorization', `Bearer ${refreshToken}`)
      .expect(401);
  });
});
