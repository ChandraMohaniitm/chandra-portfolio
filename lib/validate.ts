import {categories} from './data';
export function parseProject(raw:unknown){if(!raw||typeof raw!=='object')throw new Error('Invalid payload');const v=raw as Record<string,unknown>;
const str=(k:string,n:number=2000)=>typeof v[k]==='string'?(v[k] as string).trim().slice(0,n):'';
const title=str('title',150),category=str('category',50),description=str('description',6000);
if(!title||!description||!(categories as readonly string[]).includes(category))throw new Error('Title, description and valid category are required.');
const tech_stack=Array.isArray(v.tech_stack)?v.tech_stack.filter((x):x is string=>typeof x==='string').slice(0,35).map(x=>x.trim().slice(0,50)).filter(Boolean):[];
const link=(k:string)=>{let u=str(k,1500);if(!u)return null;try{let parsed=new URL(u);if(!['http:','https:'].includes(parsed.protocol))throw Error();return parsed.toString()}catch{throw new Error('Invalid URL: '+k)}};
return {title,category,description,tech_stack,thumbnail_url:link('thumbnail_url'),live_url:link('live_url'),github_url:link('github_url'),report_url:link('report_url')};}
