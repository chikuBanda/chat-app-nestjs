import { Test, TestingModule } from '@nestjs/testing';
import { of } from 'rxjs';
import { ChatController } from './chat.controller';
import { ChatService } from './chat.service';

describe('ChatController', () => {
  let controller: ChatController;
  const chatService = { fetchIceServers: jest.fn() };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ChatController],
      providers: [{ provide: ChatService, useValue: chatService }],
    }).compile();

    controller = module.get<ChatController>(ChatController);
  });

  it('returns the ICE servers from the chat service', async () => {
    const servers = of([{ urls: 'stun:stun.example.com' }]);
    chatService.fetchIceServers.mockReturnValue(servers);
    await expect(controller.getIceServers()).resolves.toBe(servers);
  });
});
