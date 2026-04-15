const { z } = require("zod");
const { USER_ROLES } = require("./constants");

const passwordRule = /^(?=.*[A-Z])(?=.*[^A-Za-z0-9]).{8,16}$/;

const signupSchema = z.object({
  name: z.string().min(20).max(60),
  email: z.string().email(),
  address: z.string().max(400),
  password: z.string().regex(passwordRule),
});

const createUserSchema = signupSchema.extend({
  role: z.enum([USER_ROLES.ADMIN, USER_ROLES.USER, USER_ROLES.OWNER]),
});

const createStoreSchema = z.object({
  name: z.string().min(2).max(120),
  email: z.email(),
  address: z.string().max(400),
  ownerId: z.number().int().positive(),
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

const passwordUpdateSchema = z.object({
  password: z.string().regex(passwordRule),
});

const ratingSchema = z.object({
  rating: z.number().int().min(1).max(5),
});

module.exports = {
  signupSchema,
  createUserSchema,
  createStoreSchema,
  loginSchema,
  passwordUpdateSchema,
  ratingSchema,
};
