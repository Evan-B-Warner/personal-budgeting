import { builder } from './builder.js';
import './types/category.js';

builder.queryType({});
builder.mutationType({});

export const schema = builder.toSchema();
