import Joi from "joi";

export const authorSchema = Joi.object({
  name: Joi.string().min(2).max(100).required().messages({
    "string.base": "Tên phải có kiểu là chuỗi!",
    "string.empty": "Tên không được để trống!",
    "any.required": "Tên tác giả không được để trống!",
    "string.min": "Tên tác giả phải có ít nhất {#limit} ký tự!",
    "string.max": "Tên tác giả không được vượt quá {#limit} ký tự!",
  }),
  bio: Joi.string().max(500).optional().messages({
    "string.base": "Thông tin tác giả phải có kiểu là chuỗi!",
    "string.empty": "Tiểu sử không được để trống!",
    "string.max": "Tiểu sử không được vượt quá [#limit} ký tự!",
  }),
});

export const updateAuthorSchema = Joi.object({
  name: Joi.string().min(2).max(100).optional(),
  bio: Joi.string().max(500).optional(),
}).or("name", "bio");
