import Joi from 'joi';

export const user_register_validation = Joi.object({
  name: Joi.string().min(3).max(30).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  phoneNo: Joi.string().min(3).max(30).required(),
});


export const user_login_validation = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  // deviceType: Joi.string().optional(),
  // deviceToken: Joi.string().optional(),
});

export const user_forget_validation = Joi.object({
  email: Joi.string().email().required(),
});


export const otp_validation = Joi.object({
  email: Joi.string().email().required(),
  code: Joi.string().required(),
});

export const reset_password_validation = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required()
});