'use client';
import {useRef,useState} from 'react';
import {ToolFrame,Field} from '@/components/Layout';
import example from '@/lib/offer-example.json';
import fields from '@/lib/offer-fields.json';
import type {Values} from '@/lib/compare-offer';
import {compareOffer as checkOffer} from '@/lib/capabilities';
import {track} from '@/lib/shipsite-events';
import type {UiStrings} from '@/lib/ui-strings';
export default function CompareOffer({t}:{t:UiStrings}){
 const [v,set]=useState<Values>({}),[result,show]=useState<ReturnType<typeof checkOffer>|null>(null),[error,warn]=useState(false);const advanced=useRef<HTMLDetailsElement>(null);
 const ready=Object.values(v).some(x=>x.trim()&&x!=='unknown');
 function clear(){set({});show(null);warn(false);if(advanced.current)advanced.current.open=false;document.getElementById('chosen')?.focus()}
 function loadExample(){
  const values:Values={...example,type:'coupon',eligibility:'yes'};
  set(values);show(null);warn(false);
  if(advanced.current) advanced.current.open=fields.slice(4).some(f=>Boolean(values[f.id]));
 }
 function run(){if(!ready){warn(true);document.getElementById('chosen')?.focus();return}show(checkOffer(v));
  setTimeout(()=>{track('task_start',{tool:'compare-offer'});track('task_complete',{tool:'compare-offer'})},0);
  if(advanced.current)advanced.current.open=false;requestAnimationFrame(()=>document.getElementById('answer')?.scrollIntoView({block:'nearest'}))}
 const field=(f:typeof fields[number])=>{const props={id:f.id,name:f.id,'data-tool-input':f.id,value:v[f.id]??(f.options?'unknown':''),onChange:(e:React.ChangeEvent<HTMLInputElement|HTMLSelectElement>)=>{const value=e.target.value;set(prev=>({...prev,[f.id]:value}));show(null);warn(false)}};return <Field key={f.id} label={f.label} htmlFor={f.id}>{f.options?<select {...props}>{f.options.map(o=><option value={o.value} key={o.value}>{o.label}</option>)}</select>:<input {...props} maxLength={256} placeholder={f.id==='chosen'?t.specHint:f.id==='allowed'?t.limitHint:f.id==='end'||f.id==='now'?t.dateHint:undefined}/ >}{f.id==='chosen'&&error&&<small role="alert">{t.missing}</small>}</Field>};
 function save(){if(!result)return;const text=[result.title,...result.rows.map(r=>`${r.name}：${r.values}　${r.reason}`),result.step,result.note].join('\n');const url=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='核对摘要.txt';a.click();track('export',{tool:'compare-offer',format:'txt'});setTimeout(()=>URL.revokeObjectURL(url),1000)}
 return <div data-tool="compare-offer" data-capability="compare-offer" data-operation="compare" data-state={result?'result':error?'error':'idle'}><ToolFrame label={t.run} state={result?'result':error?'error':'idle'}><form onSubmit={e=>{e.preventDefault();run()}}><div className="ss-switcher">{fields.slice(0,2).map(field)}</div><div className="ss-switcher">{fields.slice(2,4).map(field)}</div><button type="button" className="load-example" data-shipsite-example="all" onClick={loadExample}>{t.exampleLabel}</button><details ref={advanced} className="ss-tool-more"><summary>{t.more}</summary><small data-shipsite-example-credit>{t.exampleCredit}</small><div className="advanced-fields">{fields.slice(4).map(field)}</div></details><div className="ss-cluster"><button className="ss-primary" type="submit" data-jtbd-action="compare" data-tool-action="compare" aria-disabled={!ready}>{ready?t.run:t.missing}</button><button type="button" data-tool-action="clear" className="clear" onClick={clear}>{t.clear}</button></div></form>{result&&<section id="answer" className="answer" data-state="result" data-tool-output="result" aria-live="polite"><h2>{result.title}</h2><dl>{result.rows.map(r=><div key={r.name}><dt>{r.name}</dt><dd>{r.values}　<strong>{r.reason}</strong></dd></div>)}</dl><p>{result.step}{result.note}</p><div className="ss-cluster"><button type="button" className="clear" data-shipsite-export="txt" onClick={save}>{t.save}</button><a href="https://www.amazon.com/" rel="noreferrer" target="_blank">{t.amazon}</a></div></section>}</ToolFrame></div>
}
