import ts from 'typescript';
import {readFile} from 'node:fs/promises';
const js=ts.transpile(await readFile(new URL('../lib/compare-offer.ts',import.meta.url),'utf8'),{target:ts.ScriptTarget.ES2020,module:ts.ModuleKind.ES2020});
const {checkOffer}=await import(`data:text/javascript;base64,${Buffer.from(js).toString('base64')}`);
for(const cents of [1499,1500,1501]){const amount=(cents/100).toFixed(2);const row=checkOffer({chosen:'Blue',allowed:'BLUE',minimum:'15',subtotal:amount,eligibility:'yes'}).rows.find(r=>r.name.includes('最低消费'));const ok=row?.state===(cents>=1500?1:-1);console.log('MEASURE '+JSON.stringify({name:'USD 15 threshold at '+amount,ok,value:cents,unit:'cents',detail:row?.reason}));if(!ok)process.exitCode=1;}
