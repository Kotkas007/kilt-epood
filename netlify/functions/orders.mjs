import {getStore} from '@netlify/blobs';
import {randomUUID,timingSafeEqual} from 'node:crypto';
const reply=(data,status=200)=>Response.json(data,{status,headers:{'Cache-Control':'no-store'}});
const names=['KILT kell 01', 'KILT kell 02', 'KILT kell 03', 'KILT kell 04', 'KILT kell 05', 'KILT kell 06', 'KILT kell 07', 'KILT kell 08', 'KILT kell 09'];
function authorized(req){const p=process.env.ADMIN_PASSWORD||'';const a=Buffer.from(req.headers.get('authorization')||'');const b=Buffer.from('Bearer '+p);return p.length>=20&&a.length===b.length&&timingSafeEqual(a,b)}
export default async function(req){try{
 console.log('Password exists:', !!process.env.ADMIN_PASSWORD, 'Length:', (process.env.ADMIN_PASSWORD || '').length);
 const store=getStore({name:'orders',consistency:'strong'});
 if(req.method==='POST'){
 const {name,email,delivery,locker,basket}=await req.json();
 const clean=x=>typeof x==='string'&&x.trim().length>0&&x.length<=200;
 if(!clean(name)||!clean(email)||!/^\S+@\S+\.\S+$/.test(email)||!['Kättesaamine kokkuleppel','Pakiautomaat'].includes(delivery)||!clean(locker)||!Array.isArray(basket)||basket.length!==9||basket.some(x=>!Number.isInteger(x)||x<0||x>20)||!basket.some(Boolean))return reply({error:'Kontrolli tellimuse andmeid.'},400);
 const recipient=process.env.PAYMENT_RECIPIENT,iban=process.env.PAYMENT_IBAN,contact=process.env.SHOP_EMAIL;
 const shipping=delivery==='Pakiautomaat'?Number(process.env.SHIPPING_CENTS):0;
 if(!recipient||!iban||!contact||!Number.isSafeInteger(shipping)||shipping<0)return reply({error:'Tellimine pole veel aktiveeritud. Palun proovi hiljem.'},503);
 const id='KILT-'+randomUUID().toUpperCase();const total=basket.reduce((a,b)=>a+b,0)*3000+shipping;
 const order={id,name,email,delivery,locker,items:basket.map((qty,i)=>({name:names[i],qty})).filter(x=>x.qty),shipping,total,status:'Ootab makset',created:new Date().toISOString()};
 await store.setJSON(id,order);return reply({id,total,shipping,recipient,iban,contact},201);
 }
 if(!authorized(req))return reply({error:'Ligipääs keelatud'},401);
 if(req.method==='GET'){const orders=[];for await(const page of store.list({paginate:true})){for(const {key} of page.blobs){const o=await store.get(key,{type:'json'});if(o)orders.push(o)}}return reply(orders.sort((a,b)=>b.created.localeCompare(a.created)))}
 if(req.method==='PATCH'){const {id,status}=await req.json();if(typeof id!=='string'||!/^KILT-[A-F0-9-]{36}$/.test(id)||!['Ootab makset','Tasutud','Saadetud','Tühistatud'].includes(status))return reply({error:'Vigane päring'},400);const o=await store.get(id,{type:'json'});if(!o)return reply({error:'Tellimust ei leitud'},404);await store.setJSON(id,{...o,status});return reply({ok:true})}
 return reply({error:'Meetod ei ole lubatud'},405);
}catch{return reply({error:'Serveri viga. Proovi hiljem.'},500)}}
