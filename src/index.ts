import 'reflect-metadata';
import * as dotenv from 'dotenv';
import { ShardHandler } from './shardHandler';
import { validateConfig } from './vars';

dotenv.config();

validateConfig();

const shardHandler = new ShardHandler();

void shardHandler.startShards();
