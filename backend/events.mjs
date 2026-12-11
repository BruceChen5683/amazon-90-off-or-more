export async function recordEvent(req,env){
 const res=status=>new Response(null,{status});if(req.method!=='POST')return res(405);
 if(req.headers.get('origin')&&req.headers.get('origin')!==new URL(req.url).origin)return res(403);
 if(!(await env.EVENT_LIMIT.limit({key:req.headers.get('CF-Connecting-IP')||'local'})).success)return res(429);
 const {name,path,props}=await req.json().catch(()=>({}))||{};if(!/^[a-z][a-z0-9_]{1,39}$/.test(name||'')||['purchase','refund','checkout_started','checkout_completed'].includes(name)||!['/','/about/','/contact/','/privacy/','/terms/','/cookies/'].includes(path)) return res(400);
 const safe={};if(props?.entrance===true)safe.entrance=true;if(props?.probe===1)safe.probe=1;for(const k of ['tool','format','operation','where','state'])if(typeof props?.[k]==='string'&&/^[a-z0-9_-]{1,40}$/i.test(props[k]))safe[k]=props[k];
 await env.DB.batch([env.DB.prepare('INSERT INTO shipsite_events VALUES(?,?,?,?,?,?)').bind('evt_'+crypto.randomUUID().replaceAll('-','').slice(0,16),name,path,JSON.stringify(safe),new Date().toISOString(),''),env.DB.prepare('DELETE FROM shipsite_events WHERE occurred_at < ?').bind(new Date(Date.now()-90*86400000).toISOString())]);return res(204);
}
