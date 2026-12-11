const reply = (status, error) => Response.json(error ? {error} : {ok:true}, {status, headers:{'Cache-Control':'no-store'}});
export async function contact(request, env) {
  const url = new URL(request.url);
  if (request.method !== 'POST') return reply(405, 'method_not_allowed');
  if (request.headers.get('Origin') !== url.origin) return reply(403, 'origin_denied');
  try {
    const key = (env.SHIPSITE_ENVIRONMENT==='preview' && request.headers.get('x-shipsite-qa-visit')) || request.headers.get('CF-Connecting-IP') || 'unknown';
    if (!(await env.CONTACT_RATE_LIMIT.limit({key})).success) return reply(429,'rate_limited');
  } catch { return reply(503,'contact_unavailable'); }
  const invalid = () => reply(400,'invalid_request');
  if (url.search || !/^application\/json(?:\s*;\s*charset=utf-8)?$/i.test(request.headers.get('content-type')||'') || !request.body) return invalid();
  let data;
  try {
    const reader=request.body.getReader(), chunks=[]; let size=0;
    while(true){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>32768){await reader.cancel();return invalid();}chunks.push(value);}
    data=JSON.parse(await new Blob(chunks).text());
  } catch { return invalid(); }
  if (!data || typeof data.message!=='string' || Object.keys(data).some(k=>!['message','reply_to'].includes(k)) || ('reply_to' in data && typeof data.reply_to!=='string')) return invalid();
  const message=data.message.trim(), email=data.reply_to?.trim()||null;
  if (!message || [...message].length>4000 || [...(email||'')].length>254) return invalid();
  try {
    const id='msg_'+crypto.randomUUID().replaceAll('-','').slice(0,16);
    const r=await env.DB.prepare('INSERT INTO shipsite_contact_messages (id,path,payload,message,reply_to,created_at) VALUES (?,?,?,?,?,?)').bind(id,'/contact/',JSON.stringify({name:'',email:email||'',message}),message,email,new Date().toISOString()).run();
    return r.success && r.meta.changes===1 ? reply(201) : reply(503,'contact_unavailable');
  } catch { return reply(503,'contact_unavailable'); }
}
