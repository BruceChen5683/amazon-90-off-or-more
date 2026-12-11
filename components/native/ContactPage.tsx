'use client';
import {useState,type FormEvent} from 'react';
import {SiteHeader,SiteFooter} from '@/components/site/SiteChrome';
import {uiStringsFor} from '@/lib/ui-strings';
import type {NativeRouteProps} from './registry';
import {Copy} from './InlineCopy';
export default function ContactPage({config,content}:NativeRouteProps){
 const t=uiStringsFor(config.language),[busy,setBusy]=useState(false),[status,setStatus]=useState('');
 async function submit(e:FormEvent<HTMLFormElement>){e.preventDefault();if(busy)return;const form=e.currentTarget,d=new FormData(form),message=String(d.get('message')||'').trim(),email=String(d.get('email')||'').trim();if(!message){setStatus(t.invalidMessage);form.querySelector('textarea')?.focus();return;}setBusy(true);setStatus(t.sendingMessage);try{const r=await fetch('/api/_site/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({message,...(email?{reply_to:email}:{})})});if(r.status===201&&(await r.json()).ok===true){form.reset();setStatus(t.storedMessage)}else setStatus(r.status===429?t.limitedMessage:t.retryMessage)}catch{setStatus(t.retryMessage)}finally{setBusy(false)}}
 return <><SiteHeader config={config} currentPath="/contact/"/><main id="main" className="ss-lines support"><h1>{content.h1}</h1><div className="support-grid"><form onSubmit={submit} data-shipsite-contact><p><Copy text={content.heroText}/></p><label>{t.messageLabel}<textarea name="message" required maxLength={4000} rows={6}/></label><label>{t.replyLabel}<input name="email" type="email" autoComplete="email" maxLength={254}/></label><button className="ss-primary" disabled={busy} aria-busy={busy}>{busy?t.sendingMessage:t.sendMessage}</button><p role="status" aria-live="polite" data-shipsite-status>{status}</p></form><div>{content.sections.map(s=><section key={s.id} id={s.id}><h2>{s.title}</h2><p><Copy text={s.body}/></p></section>)}</div></div></main><SiteFooter config={config}/></>}
