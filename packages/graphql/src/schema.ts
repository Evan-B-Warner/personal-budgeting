import { builder } from './builder.js';
import './types/category.js';
import './types/auth.js';
import './types/user.js';
import './types/income.js';
import './types/transaction.js';

builder.queryType({});
builder.mutationType({});

export const schema = builder.toSchema();
