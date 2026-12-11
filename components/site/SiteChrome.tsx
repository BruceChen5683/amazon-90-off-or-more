"use client";
import {usePathname} from "next/navigation";
import {Header,Footer} from '@/components/Layout';
import type {SiteConfig} from '@/lib/site-config';
import {uiStringsFor} from '@/lib/ui-strings';
export function SiteHeader({config}:{config:SiteConfig;currentPath?:string}){const currentPath=usePathname();const t=uiStringsFor(config.language);const nav=[...config.nav,...(config.footerGroups??[]).flatMap(g=>g.links).filter(l=>['/about/','/contact/'].includes(l.href))];return <><a className="skip" href="#main">{t.skip}</a><Header menuLabel={t.menu} brand={<a className="brand-lockup" href="/">{config.brandLogo&&<img src={config.brandLogo} alt="" width="32" height="32"/>}{config.brandName}</a>} links={nav.map(l=><a key={l.href} href={l.href} aria-current={l.href===currentPath?'page':undefined}>{l.label}</a>)}/></>}
export function SiteFooter({config}:{config:SiteConfig}){const t=uiStringsFor(config.language);return <Footer smallprint={<><span>© {new Date().getFullYear()} {config.brandName}　{config.footerNote}</span><a href="https://shipsite.ai">{t.credit}</a></>}>{(config.footerGroups??[]).map(g=><div key={g.title}><strong>{g.title}</strong>{g.links.map(l=><a key={l.href} href={l.href}>{l.label}</a>)}</div>)}</Footer>}
