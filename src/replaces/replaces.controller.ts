import { Controller, Post, Body, BadRequestException } from '@nestjs/common';
import { ReplacesService } from './replaces.service';
import { ReplaceResponseDto } from './dto/replaceResponse.dto';
import { replaceSchema } from './validator/replaceSchema';
import { ValidationResult } from 'joi';

@Controller('replaces')
export class ReplacesController {
  constructor(private readonly replacesService: ReplacesService) {}

  /**
   * This method is an HTTP POST endpoint that receives a payload, validates it against a schema, and then uses the ReplacesService to perform a replacement operation on the payload. If the payload is invalid according to the schema, it throws a BadRequestException.
   * @param payload JSON object
   * @returns ReplaceResponseDto which contains the object that has been processed, the number of replacements made, and whether the replacement process was stopped due to reaching a predefined limit.
   */
  @Post()
  replaceValues(@Body() payload: unknown): ReplaceResponseDto {
    const result: ValidationResult = replaceSchema.validate(payload);

    if (result.error) {
      throw new BadRequestException('Invalid payload');
    }

    return this.replacesService.replaceValues(result.value);
  }
}
