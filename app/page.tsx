import { getProjects } from '@/lib/db';
import Portfolio from '@/components/Portfolio';

export const dynamic = 'force-dynamic';

export default async function Home() {
  const projects = await getProjects().catch(() => []);

  return <Portfolio projects={projects} />;
}