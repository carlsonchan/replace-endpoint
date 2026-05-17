import { Test, TestingModule } from '@nestjs/testing';
import { ReplacesService } from './replaces.service';
import { describe, it, beforeEach, expect, jest } from '@jest/globals';
import { ConfigService } from '@nestjs/config';

describe('ReplacesService', () => {
  let service: ReplacesService;

  const configMock = {
    get: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ReplacesService,
        {
          provide: ConfigService,
          useValue: configMock,
        },
      ],
    }).compile();

    service = module.get<ReplacesService>(ReplacesService);
    configMock.get.mockReturnValue(10);
  });

  it('when input does not contain dogs then return as is', () => {
    const input = { pet: 'cat' };

    const result = service.replaceValues(input);
    expect(result.result).toEqual(input);
    expect(result.replacements).toBe(0);
    expect(result.stopped).toBe(false);
  });

  it('when input contains dog then replace with cat', () => {
    const input = { pet: 'dog' };
    const expectedOutput = { pet: 'cat' };

    const result = service.replaceValues(input);
    expect(result.result).toEqual(expectedOutput);
    expect(result.replacements).toBe(1);
    expect(result.stopped).toBe(false);
  });

  it('when the replacement limit is reached then remaining values are unchanged', () => {
    configMock.get.mockReturnValue(2);
    const input = { pets: ['dog', 'dog', 'dog'] };
    const expectedOutput = { pets: ['cat', 'cat', 'dog'] };

    const result = service.replaceValues(input);
    expect(result.result).toEqual(expectedOutput);
    expect(result.replacements).toBe(2);
    expect(result.stopped).toBe(true);
  });

  it('when the object contains kvp, array and nested object then returns transformed object', () => {
    const input = {
      pet: 'dog',
      pets: ['dog', 'cat', 'rabbit'],
      nested: { pet: 'dog' },
    };
    const expectedOutput = {
      pet: 'cat',
      pets: ['cat', 'cat', 'rabbit'],
      nested: { pet: 'cat' },
    };

    const result = service.replaceValues(input);
    expect(result.result).toEqual(expectedOutput);
    expect(result.replacements).toBe(3);
    expect(result.stopped).toBe(false);
  });

  it('when the object is nested deeply then return transformed object', () => {
    const input = { pet: { pet: { pet: { pet: { pet: 'dog' } } } } };
    const expectedOutput = { pet: { pet: { pet: { pet: { pet: 'cat' } } } } };

    const result = service.replaceValues(input);
    expect(result.result).toEqual(expectedOutput);
    expect(result.replacements).toBe(1);
    expect(result.stopped).toBe(false);
  });

  it('when the object is wide then return transformed object', () => {
    const input = {
      pets: 'dog',
      pets2: 'dog',
      pets3: 'dog',
      pets4: 'dog',
      pets5: 'dog',
    };
    const expectedOutput = {
      pets: 'cat',
      pets2: 'cat',
      pets3: 'cat',
      pets4: 'cat',
      pets5: 'cat',
    };

    const result = service.replaceValues(input);
    expect(result.result).toEqual(expectedOutput);
    expect(result.replacements).toBe(5);
    expect(result.stopped).toBe(false);
  });

  it('when the replacement strings are changed then the output uses the custom string ', () => {
    const input = { a: 'a', b: 'a', c: 'a', d: 'a', e: 'a' };
    const expectedOutput = { a: 'b', b: 'b', c: 'b', d: 'b', e: 'b' };

    const result = service.replaceValues(input, 'a', 'b');
    expect(result.result).toEqual(expectedOutput);
    expect(result.replacements).toBe(5);
    expect(result.stopped).toBe(false);
  });

  it('when the strings are not exactly dog then return as is', () => {
    const input = {
      pet: 'dogs',
      pets2: 'doge',
      pets3: 'catdog',
      pets4: 'rabbit',
    };

    const result = service.replaceValues(input);
    expect(result.result).toEqual(input);
    expect(result.replacements).toBe(0);
    expect(result.stopped).toBe(false);
  });

  it('when an empty object is used then return as is', () => {
    const input = {};

    const result = service.replaceValues(input);
    expect(result.result).toEqual(input);
    expect(result.replacements).toBe(0);
    expect(result.stopped).toBe(false);
  });

  it('when non strings are passed in the object then return as is', () => {
    const input = {
      number: 1,
      boolean: true,
      null: null,
      undefined: undefined,
    };

    const result = service.replaceValues(input);
    expect(result.result).toEqual(input);
    expect(result.replacements).toBe(0);
    expect(result.stopped).toBe(false);
  });
});
