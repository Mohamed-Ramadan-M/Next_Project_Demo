// lib/schema.ts
import { z } from 'zod';

export const RegisterSchema = z.object({
  name: z.string().min(2, "name should be mare than 2 letters"),
  email: z.string().email("the email is not correct"),
  password : z.string().min(8, "password should be more than 8 charactes or numbers"),
  phone: z.string().min(10, "should be have 10 digits at least"),
});

export const LoginSchema = z.object({
  email: z.string().email("the email is not correct"),
  password : z.string().min(8, "password should be more than 8 charactes or numbers"),
});