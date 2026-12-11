import express from 'express';
import { createGraphQLServer } from './graphql.js';
import { cache } from '@personal-finance/cache';

const app = express();

const yoga = createGraphQLServer(cache);

app.use(yoga.graphqlEndpoint, yoga);

app.listen(3000);
