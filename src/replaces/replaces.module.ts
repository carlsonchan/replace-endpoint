import { Module } from '@nestjs/common';
import { ReplacesService } from './replaces.service';
import { ReplacesController } from './replaces.controller';

@Module({
  controllers: [ReplacesController],
  providers: [ReplacesService],
})
export class ReplacesModule {}
