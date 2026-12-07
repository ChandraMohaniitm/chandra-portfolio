import { NextResponse } from 'next/server';
import {cookieOptions,newSession} from '@/lib/auth';
import {timingSafeEqual} from 'node:crypto';
export const runtime='nodejs';
function same(a:string,b:string){const aa=Buffer.from(a),bb=Buffer.from(b);return aa.length===bb.length&&timingSafeEqual(aa,bb)}
export async function POST(req:Request){try{const {email,password}=await req.json();const configuredEmail=process.env.ADMIN_EMAIL||'admin.chandra2005@iitm.ac.in';const configuredPass=process.env.ADMIN_PASSWORD;if(!configuredPass||configuredPass.startsWith('CHANGE_THIS'))return NextResponse.json({error:'Admin password is not configured.'},{status:503});if(typeof email!=='string'||typeof password!=='string'||!same(email.toLowerCase().trim(),configuredEmail.toLowerCase())||!same(password,configuredPass))return NextResponse.json({error:'Invalid email or password'},{status:401});const res=NextResponse.json({ok:true});res.cookies.set('portfolio_session',await newSession(),cookieOptions);return res}catch{return NextResponse.json({error:'Could not sign in'},{status:400})}}
