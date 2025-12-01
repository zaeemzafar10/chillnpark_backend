import { Request, Response, NextFunction } from 'express';
import Joi from 'joi';


export const validate = (schema: Joi.ObjectSchema) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    const { error } = schema.validate(req.body, { abortEarly: false }); // <-- this is key
    if (error) {
      const messages = error.details.map((err) => err.message);
      res.status(400).json({ errors: messages });
      return;
    }
    next();
  };
};

