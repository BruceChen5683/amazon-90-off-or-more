import type {NativeRouteProps} from './registry';
import {SiteHeader,SiteFooter} from '@/components/site/SiteChrome';
import {Copy} from './InlineCopy';
export default function PrivacyPage({config,content:c}:NativeRouteProps){return <><SiteHeader config={config} currentPath="/privacy/"/><main id="main" className="document ss-lines policy"><header className="doc-head"><h1>{c.h1}</h1><p>{c.heroText}</p></header>{c.sections.map(s=><section className="policy-row" key={s.id} id={s.id}><h2>{s.title}</h2><p><Copy text={s.body}/></p></section>)}</main><SiteFooter config={config}/></>}
