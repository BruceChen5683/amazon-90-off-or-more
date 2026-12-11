import {HeroTool,Section} from '@/components/Layout';
import {SiteHeader,SiteFooter} from '@/components/site/SiteChrome';
import type {NativeRouteProps} from './registry';
import CompareOffer from './CompareOffer';
import {uiStringsFor} from '@/lib/ui-strings';
import {Copy} from './InlineCopy';
export default function HomePage({config,content}:NativeRouteProps){const t=uiStringsFor(config.language);return <><SiteHeader config={config} currentPath="/"/><main id="main"><HeroTool title={content.h1} id="check" intro={content.heroText}><CompareOffer t={t}/></HeroTool>{content.sections.map(s=><section key={s.id} id={s.id==='eligibility'?'eligibility-guide':s.id} className="ss-section ss-lines reading">{s.id==='closing'&&!!content.faq?.length&&<div><h2>{t.faqTitle}</h2>{content.faq.map(q=><details key={q.question}><summary>{q.question}</summary><p>{q.answer}</p></details>)}</div>}<h2>{s.title}</h2><p><Copy text={s.id==='closing'?s.body.replace('(/)','(#check)'):s.body}/></p>{(s.items??s.steps)?.map(i=><div key={i.title}><h3>{i.title}</h3><p><Copy text={i.body}/></p></div>)}</section>)}</main><SiteFooter config={config}/></>}
