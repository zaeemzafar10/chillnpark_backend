import Joi from 'joi';

export const subscription_validation = Joi.object({
  title: Joi.string().min(3).max(30).required(),
  planType: Joi.string().min(3).max(30).required(),
  price: Joi.number().required(),
  features: Joi.array().required(),
});