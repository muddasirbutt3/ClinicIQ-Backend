import Joi from "Joi";

const messages = {
  "string.empty": "{#label} can't be empty",
  "any.required": "{#label} is reuqired",
  "string.email": "{#label} is not a vaild email",
};
const strongPassword = Joi.string()
  .min(8)
  .pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])/)
  .required()
  .messages({
    "string.min": "Password must be at least 8 characters long",
    "string.pattern.base":
      "Password must contain at least one uppercase, one lowercase, one number and one special character",
    "string.empty": "Password can't be empty",
    "any.required": "Password is required",
  });

export const loginSchema = Joi.object({
  email: Joi.string().email().required().messages(messages),
  password:strongPassword,
}).unknown(true);

export const signSchema = Joi.object({
  email: Joi.string().email().required().messages(messages),
  password:strongPassword,
  username: Joi.string().required().messages(messages),
}).unknown(true);
