import type {NativeRouteProps} from './registry';
import {SiteHeader,SiteFooter} from '@/components/site/SiteChrome';
import {Copy} from './InlineCopy';
export default function AboutPage({config,content:c}:NativeRouteProps){return <><SiteHeader config={config} currentPath="/about/"/><main id="main" className="document ss-lines method"><header className="doc-head"><h1>{c.h1}</h1><p>{c.heroText}</p></header><div className="method-notes">{c.sections.map((s,i)=><section key={s.id} id={s.id}><h2>{s.title}</h2><p><Copy text={s.body}/></p>{i===0&&c.ctas.map(a=><a className="text-action" key={a.href} href={a.href}>{a.label}</a>)}</section>)}</div></main><SiteFooter config={config}/></>}
