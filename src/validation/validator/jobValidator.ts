import Joi from 'joi';

export const job_validation = Joi.object({
  name: Joi.string().required(),
  address: Joi.string().required(),
  email: Joi.string().email().required(),
  phoneNo: Joi.string().required(),
  title: Joi.string().required(),
  desc: Joi.string().required(),
  dueDate: Joi.string().isoDate().optional(),
  employees: Joi.string().optional(),
  checklist: Joi.string().optional(),
  emp_checklist: Joi.string().optional(),
  jobImage : Joi.optional()
});