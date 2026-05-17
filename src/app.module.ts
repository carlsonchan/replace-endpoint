import { Module } from '@nestjs/common';
import { ReplacesModule } from './replaces/replaces.module';
import { ConfigModule } from '@nestjs/config';
import Joi from 'joi';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      ignoreEnvFile: process.env.NODE_ENV === 'test',
      validationSchema: Joi.object({
        MAXIMUM_REPLACEMENT: Joi.number().integer().min(1).required(),
      }),
    }),
    ReplacesModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
