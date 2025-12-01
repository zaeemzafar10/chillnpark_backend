import Joi from 'joi';

export const query_validation = Joi.object({
  name: Joi.string().min(3).max(30).required(),
  email: Joi.string().email().required(),
  phoneNo: Joi.string().min(3).max(30).required(),
  subject: Joi.string().min(3).max(30).required(),
  message: Joi.string().min(3).max(30).required(),
});