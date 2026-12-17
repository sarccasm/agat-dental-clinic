// Cloudflare Pages Function. Set secrets and a verified webhook before going live.
interface Env { TURNSTILE_SECRET_KEY:string; BOOKING_WEBHOOK_URL:string; BOOKING_WEBHOOK_TOKEN:string; ALLOWED_ORIGIN:string }
const json=(data:unknown,status=200)=>new Response(JSON.stringify(data),{status,headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'}});
export const onRequestPost=async({request,env}:{request:Request;env:Env})=>{
 if(!env.TURNSTILE_SECRET_KEY||!env.BOOKING_WEBHOOK_URL||!env.BOOKING_WEBHOOK_TOKEN||!env.ALLOWED_ORIGIN)return json({error:'Канал запису ще не підключено.'},503);
 if(request.headers.get('Origin')!==env.ALLOWED_ORIGIN)return json({error:'Недозволений запит.'},403);
 if(!request.headers.get('Content-Type')?.includes('application/json'))return json({error:'Некоректний формат.'},415);
 if(Number(request.headers.get('Content-Length')||0)>4096)return json({error:'Завеликий запит.'},413);
 let body:any;try{const raw=await request.text();if(raw.length>4096)return json({error:'Завеликий запит.'},413);body=JSON.parse(raw)}catch{return json({error:'Некоректний запит.'},400)}
 if(body.website||body.consent!==true||typeof body.token!=='string'||body.token.length>2048||typeof body.name!=='string'||body.name.trim().length<2||body.name.length>100||typeof body.phone!=='string'||!/^\+380\d{9}$/.test(body.phone.replace(/\s/g,''))||typeof body.service!=='string'||body.service.length<2||body.service.length>100||typeof body.date!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(body.date)||!Number.isFinite(Date.parse(body.date))||typeof body.comment!=='string'||body.comment.length>500||typeof body.doctor!=='string'||body.doctor.length>100)return json({error:'Перевірте поля форми.'},400);
 try{
 const verify=await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify',{method:'POST',body:new URLSearchParams({secret:env.TURNSTILE_SECRET_KEY,response:body.token})});
 const result=await verify.json() as {success?:boolean;hostname?:string};if(!result.success||result.hostname!==new URL(env.ALLOWED_ORIGIN).hostname)return json({error:'Перевірка не пройдена.'},400);
 const url=new URL(env.BOOKING_WEBHOOK_URL);if(url.protocol!=='https:')return json({error:'Канал запису не налаштовано.'},503);
 const forward=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+env.BOOKING_WEBHOOK_TOKEN},body:JSON.stringify({id:crypto.randomUUID(),name:body.name.trim(),phone:body.phone.replace(/\s/g,''),service:body.service,date:body.date,comment:body.comment,doctor:body.doctor,consent:true,submittedAt:new Date().toISOString()})});
 if(!forward.ok)return json({error:'Не вдалося надіслати заявку.'},502);return json({success:true});
 }catch{return json({error:'Не вдалося надіслати заявку.'},502)}
};
