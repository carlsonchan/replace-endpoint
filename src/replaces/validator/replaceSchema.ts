import * as Joi from 'joi';

export const replaceSchema = Joi.object().required().unknown(true);
