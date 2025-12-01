import Joi from 'joi';

export const content_validation = Joi.object({
  title: Joi.string().min(3).max(30).required(),
  desc: Joi.string().min(3).required(),
});