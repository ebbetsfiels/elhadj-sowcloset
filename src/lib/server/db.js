import mysql from 'mysql2/promise';
import mysql from 'mysql2/promise';import {DB_HOST,DB_USER,DB_PASS,DB_NAME } from '$app/env/private';
export const db=mysql.CreatePool({
    host:DB_HOST,
    user:DB_USER,
    password:DB_PASS,
    detabase:DB_NAME
})