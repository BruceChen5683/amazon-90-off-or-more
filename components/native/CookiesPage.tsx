import type {NativeRouteProps} from './registry';
import {SiteHeader,SiteFooter} from '@/components/site/SiteChrome';
import {Copy} from './InlineCopy';
export default function CookiesPage({config,content:c}:NativeRouteProps){return <><SiteHeader config={config} currentPath="/cookies/"/><main id="main" className="document ss-lines storage"><header className="doc-head"><h1>{c.h1}</h1><p><Copy text={c.heroText}/></p></header>{c.sections.map(s=><section id={s.id} key={s.id}><h2>{s.title}</h2><p><Copy text={s.body}/></p>{s.steps&&<ol>{s.steps.map(step=><li key={step.title}><h3>{step.title}</h3><p><Copy text={step.body}/></p></li>)}</ol>}</section>)}</main><SiteFooter config={config}/></>}
