import Joi from 'joi';

export const inventory_validation = Joi.object({
  name: Joi.string().min(3).max(30).required(),
  desc: Joi.string().min(3).required(),
  qty: Joi.number().min(1).required()
});