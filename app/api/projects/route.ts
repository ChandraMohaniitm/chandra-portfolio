import {NextResponse} from 'next/server';
import {getProjects,database} from '@/lib/db';
import {isAdmin} from '@/lib/auth';
import {parseProject} from '@/lib/validate';
export async function GET(){try{return NextResponse.json(await getProjects())}catch{return NextResponse.json({error:'Could not load projects. Check database setup.'},{status:500})}}
export async function POST(req:Request){if(!await isAdmin())return NextResponse.json({error:'Unauthorized'},{status:401});try{const v=parseProject(await req.json());const sql=database();const rows=await sql`INSERT INTO projects(title,category,description,tech_stack,thumbnail_url,live_url,github_url,report_url) VALUES (${v.title},${v.category},${v.description},${v.tech_stack},${v.thumbnail_url},${v.live_url},${v.github_url},${v.report_url}) RETURNING id::text`;return NextResponse.json({id:rows[0].id},{status:201})}catch(e){return NextResponse.json({error:e instanceof Error?e.message:'Failed to save project'},{status:400})}}
