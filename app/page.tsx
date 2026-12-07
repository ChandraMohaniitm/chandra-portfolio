import {getProjects} from '@/lib/db';
import Portfolio from '@/components/Portfolio';
export const dynamic='force-dynamic';
export default async function Home(){let projects;try{projects=await getProjects()}catch{projects=[]}return <Portfolio projects={projects}/>}
