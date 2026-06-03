import * as dotenv from 'dotenv';
dotenv.config();

export const LOG_API_URL = "http://4.224.186.213/evaluation-service/logs";
export const AUTH_TOKEN = process.env.LOG_AUTH_TOKEN || "";
