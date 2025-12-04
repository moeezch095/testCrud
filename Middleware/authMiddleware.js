import Joi from "joi";

// REGISTER
export const registerValidation = Joi.object({
  name: Joi.string().required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
});

// LOGIN
export const loginValidation = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required(),
});

// UPDATE USER
export const updateValidation = Joi.object({
  name: Joi.string(),
  email: Joi.string().email(),
  password: Joi.string().min(6),
});

// FORGOT PASSWORD
export const forgotValidation = Joi.object({
  email: Joi.string().email().required(),
});

// RESET PASSWORD
export const resetValidation = Joi.object({
  newPassword: Joi.string().min(6).required(),
});
