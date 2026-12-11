import { builder } from './builder.js';
import './types/category.js';

builder.queryType({});

export const schema = builder.toSchema();
