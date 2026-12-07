import { neon } from '@neondatabase/serverless';
import { starterProjects, type Project } from './data';
export function database(){const url=process.env.DATABASE_URL; if(!url) throw new Error('DATABASE_URL is not configured.');return neon(url)}
export async function getProjects():Promise<Project[]>{if(!process.env.DATABASE_URL) return starterProjects;const sql=database();const rows=await sql`SELECT id::text,title,category,description,tech_stack,thumbnail_url,live_url,github_url,report_url,created_at::text FROM projects ORDER BY created_at DESC`;return rows as Project[]}
