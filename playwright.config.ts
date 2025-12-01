/// <reference types="node" />
import { defineConfig } from '@playwright/test';

const ENV = process.env.ENV || 'prod';

const URLS = {
  dev: 'https://dev.example.com',
  qa: 'https://qa.example.com',
  prod: 'https://www.amaysim.com.au/',
};

export default defineConfig({
  use: {
    baseURL: URLS[ENV],
  },
});

