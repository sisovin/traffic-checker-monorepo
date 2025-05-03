import { Test, TestingModule } from '@nestjs/testing';
import { AuthService } from '../auth/auth.service';
import { TrafficService } from '../traffic/traffic.service';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
import { CreateUserDto } from '../auth/dto/create-user.dto';
import { LoginUserDto } from '../auth/dto/login-user.dto';
import { User } from '../auth/user.entity';
import { TrafficDTO } from '../traffic/dto/traffic.dto';

describe('AuthService', () => {
  let authService: AuthService;
  let usersService: UsersService;
  let jwtService: JwtService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        {
          provide: UsersService,
          useValue: {
            create: jest.fn(),
            findOne: jest.fn(),
          },
        },
        {
          provide: JwtService,
          useValue: {
            sign: jest.fn(),
          },
        },
      ],
    }).compile();

    authService = module.get<AuthService>(AuthService);
    usersService = module.get<UsersService>(UsersService);
    jwtService = module.get<JwtService>(JwtService);
  });

  it('should register a user', async () => {
    const createUserDto: CreateUserDto = { email: 'test@example.com', password: 'password' };
    const user: User = { id: 1, email: 'test@example.com', password: 'password', createdAt: new Date(), updatedAt: new Date() };

    jest.spyOn(usersService, 'create').mockResolvedValue(user);

    expect(await authService.register(createUserDto)).toEqual(user);
  });

  it('should login a user', async () => {
    const user: User = { id: 1, email: 'test@example.com', password: 'password', createdAt: new Date(), updatedAt: new Date() };
    const token = 'token';
    const authData = { userId: user.id, token, expiresIn: 3600 };

    jest.spyOn(jwtService, 'sign').mockReturnValue(token);

    expect(await authService.login(user)).toEqual(authData);
  });

  it('should validate a user', async () => {
    const user: User = { id: 1, email: 'test@example.com', password: 'password', createdAt: new Date(), updatedAt: new Date() };

    jest.spyOn(usersService, 'findOne').mockResolvedValue(user);

    expect(await authService.validateUser('test@example.com', 'password')).toEqual(user);
  });

  it('should not validate a user with incorrect password', async () => {
    const user: User = { id: 1, email: 'test@example.com', password: 'password', createdAt: new Date(), updatedAt: new Date() };

    jest.spyOn(usersService, 'findOne').mockResolvedValue(user);

    expect(await authService.validateUser('test@example.com', 'wrongpassword')).toBeNull();
  });
});

describe('TrafficService', () => {
  let trafficService: TrafficService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [TrafficService],
    }).compile();

    trafficService = module.get<TrafficService>(TrafficService);
  });

  it('should get traffic data', async () => {
    const trafficData: TrafficDTO = {
      url: 'http://example.com',
      visits: 100,
      uniqueVisitors: 50,
      pageViews: 200,
      averageDuration: 300,
      bounceRate: 0.5,
      date: new Date(),
    };

    trafficService['trafficData'] = [trafficData];

    expect(await trafficService.getTrafficData('http://example.com')).toEqual(trafficData);
  });

  it('should refresh traffic data', async () => {
    const trafficData: TrafficDTO = {
      url: 'http://example.com',
      visits: 100,
      uniqueVisitors: 50,
      pageViews: 200,
      averageDuration: 300,
      bounceRate: 0.5,
      date: new Date(),
    };

    expect(await trafficService.refreshTrafficData(trafficData)).toEqual(trafficData);
    expect(trafficService['trafficData']).toContain(trafficData);
  });

  it('should get traffic history', async () => {
    const trafficData: TrafficDTO = {
      url: 'http://example.com',
      visits: 100,
      uniqueVisitors: 50,
      pageViews: 200,
      averageDuration: 300,
      bounceRate: 0.5,
      date: new Date(),
    };

    trafficService['trafficData'] = [trafficData];

    expect(await trafficService.getTrafficHistory()).toEqual([trafficData]);
  });
});
