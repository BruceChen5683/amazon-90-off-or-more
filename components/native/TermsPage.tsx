import type {NativeRouteProps} from './registry';
import {SiteHeader,SiteFooter} from '@/components/site/SiteChrome';
import {Copy} from './InlineCopy';
export default function TermsPage({config,content:c}:NativeRouteProps){return <><SiteHeader config={config} currentPath="/terms/"/><main id="main" className="document ss-lines"><header className="doc-head"><h1>{c.h1}</h1><p>{c.heroText}</p></header><div className="clauses"><nav aria-label={c.h1}>{c.sections.map(s=><a key={s.id} href={'#'+s.id}>{s.title}</a>)}</nav><div>{c.sections.map(s=><section id={s.id} key={s.id}><h2>{s.title}</h2><p><Copy text={s.body}/></p></section>)}</div></div></main><SiteFooter config={config}/></>}
