import Joi from 'joi';

export const signupSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  fullname: Joi.string().allow('', null),
  username: Joi.string().alphanum().min(3).max(30).optional(),
  topicsOfInterest: Joi.array().items(Joi.string()).optional()
});

export const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required()
});

export const searchSchema = Joi.object({
  q: Joi.string().min(1).required(),
  limit: Joi.number().integer().min(1).max(20).default(5)
});

export const saveResourceSchema = Joi.object({
  resourceId: Joi.string().required(),
  category: Joi.string().valid('video', 'book', 'notes').required(),
  tags: Joi.array().items(Joi.string()).optional(),
  notes: Joi.string().allow('', null)
});

export const updateSavedSchema = Joi.object({
  status: Joi.string().valid('saved', 'in progress', 'completed').required(),
  notes: Joi.string().allow('', null),
  tags: Joi.array().items(Joi.string()).optional()
});
