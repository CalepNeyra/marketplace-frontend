import "server-only";
export const API_URL = (process.env.API_URL || "http://localhost:3001/api").replace(/\/$/, "");
export const COOKIE = "digitalhub_session";
export type User = { id:number; nombre:string; email:string; Role:{id:number;nombre:"ADMIN"|"CUSTOMER"} };
export async function getUser(token:string):Promise<{user:User|null; unavailable:boolean}> { try { const r=await fetch(`${API_URL}/auth/me`,{headers:{Authorization:`Bearer ${token}`},cache:"no-store"}); if(r.status===401) return {user:null,unavailable:false}; if(!r.ok) return {user:null,unavailable:true}; const data=await r.json(); return {user:data.data as User,unavailable:false}; } catch { return {user:null,unavailable:true}; } }
