import type {Metadata} from 'next';
import './globals.css';
export const metadata:Metadata={title:'Chandra Mohan | AI & Data Science Portfolio',description:'Chandra Mohan — AI Engineer, Data Science & GenAI projects, professional experience, and achievements.'};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
