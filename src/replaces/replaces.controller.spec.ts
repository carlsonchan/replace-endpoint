import { Test, TestingModule } from '@nestjs/testing';
import { ReplacesController } from './replaces.controller';
import { ReplacesService } from './replaces.service';
import { describe, it, beforeEach, expect, jest } from '@jest/globals';
import { ReplaceResponseDto } from './dto/replaceResponse.dto';
import { BadRequestException } from '@nestjs/common';

describe('ReplacesController', () => {
  let controller: ReplacesController;
  let replacesService: ReplacesService;

  const mockService = {
    replaceValues: jest.fn(),
  };
  beforeEach(async () => {
    jest.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ReplacesController],
      providers: [
        {
          provide: ReplacesService,
          useValue: mockService,
        },
      ],
    }).compile();

    controller = module.get<ReplacesController>(ReplacesController);
    replacesService = module.get<ReplacesService>(ReplacesService);
  });

  it('when a valid payload is provided then return transformed payload with metadata', () => {
    const payload = { pet: 'dog' };
    const expectedResponse: ReplaceResponseDto = {
      result: { pet: 'dog' },
      replacements: 1,
      stopped: false,
    };

    jest
      .spyOn(replacesService, 'replaceValues')
      .mockReturnValue(expectedResponse);

    const response = controller.replaceValues(payload);

    expect(mockService.replaceValues).toHaveBeenCalledWith(payload);
    expect(response).toBe(expectedResponse);
  });

  it('when an invalid payload is provided then throw bad request', () => {
    expect(() => controller.replaceValues('dog')).toThrow(BadRequestException);
    expect(mockService.replaceValues).not.toHaveBeenCalled();
  });
});
