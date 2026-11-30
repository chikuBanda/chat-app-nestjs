import { HttpService } from '@nestjs/axios';
import { InternalServerErrorException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { firstValueFrom, of } from 'rxjs';
import { ChatService } from './chat.service';

describe('ChatService', () => {
  let service: ChatService;
  const httpService = { get: jest.fn() };
  const env = process.env;

  beforeEach(async () => {
    process.env = { ...env };
    httpService.get.mockReset();
    const module: TestingModule = await Test.createTestingModule({
      providers: [ChatService, { provide: HttpService, useValue: httpService }],
    }).compile();

    service = module.get<ChatService>(ChatService);
  });

  afterAll(() => {
    process.env = env;
  });

  it('fails clearly when the TURN credentials are not configured', () => {
    delete process.env.METERED_DOMAIN;
    delete process.env.METERED_API_KEY;
    expect(() => service.fetchIceServers()).toThrow(InternalServerErrorException);
    expect(httpService.get).not.toHaveBeenCalled();
  });

  it('fetches ICE servers from Metered with the key from the environment', async () => {
    process.env.METERED_DOMAIN = 'example.metered.live';
    process.env.METERED_API_KEY = 'test-key';
    const servers = [{ urls: 'turn:example.metered.live:80', username: 'u', credential: 'c' }];
    httpService.get.mockReturnValue(of({ data: servers }));

    await expect(firstValueFrom(service.fetchIceServers())).resolves.toEqual(servers);
    expect(httpService.get).toHaveBeenCalledWith(
      'https://example.metered.live/api/v1/turn/credentials',
      { params: { apiKey: 'test-key' } },
    );
  });
});
