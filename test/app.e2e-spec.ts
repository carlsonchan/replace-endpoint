import { Test } from '@nestjs/testing';
import { AppModule } from './../src/app.module';
import { describe, it, expect } from '@jest/globals';

describe('Config validation', () => {
  it('fails without MAXIMUM_REPLACEMENT', async () => {
    process.env.NODE_ENV = 'test';

    await expect(async () => {
      await Test.createTestingModule({
        imports: [AppModule],
      }).compile();
    }).rejects.toThrow();
  });
  // TODO: Validate when MAXIMUM_REPLACEMENT is not a number
  // TODO: Validate when MAXIMUM_REPLACEMENT is less than 1
  // TODO: Validate env value are loaded
  // TODO: Validate env value are valid
  // TODO: validate request body limit
});
