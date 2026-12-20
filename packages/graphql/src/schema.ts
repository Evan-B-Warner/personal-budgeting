import { builder } from './builder.js';
import './types/category.js';
import './types/auth.js';
import './types/user.js';

builder.queryType({});
builder.mutationType({});

export const schema = builder.toSchema();
