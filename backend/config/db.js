import { neon } from '@neondatabase/serverless'
import dotenv from 'dotenv'
dotenv.config()

const {DB_USER,DBPASSWORD,DB_HOST,DB_DATABASE} = process.env;

// creates a SQL connection using our env variables
export const sql = neon(
    `postgresql://${DB_USER}:${DBPASSWORD}@${DB_HOST}/${DB_DATABASE}?sslmode=require`
)

// this sql function we export is used as a tagged template literal , which aloows us to write SQL queries