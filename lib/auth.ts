import { SignJWT, jwtVerify } from 'jose';
import { cookies } from 'next/headers';
const key=()=>{const secret=process.env.SESSION_SECRET;if(!secret||secret.length<32) throw new Error('SESSION_SECRET must have at least 32 characters');return new TextEncoder().encode(secret)};
export async function newSession(){return new SignJWT({role:'admin'}).setProtectedHeader({alg:'HS256'}).setIssuedAt().setExpirationTime('7d').sign(key())}
export async function isAdmin(){try{const token=(await cookies()).get('portfolio_session')?.value;if(!token) return false;const {payload}=await jwtVerify(token,key());return payload.role==='admin'}catch{return false}}
export const cookieOptions={httpOnly:true,secure:process.env.NODE_ENV==='production',sameSite:'lax' as const,path:'/',maxAge:60*60*24*7};
