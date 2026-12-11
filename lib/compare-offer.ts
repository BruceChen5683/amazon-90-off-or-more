export type Values = Record<string,string>;
export type Row = {name:string, values:string, reason:string, state:-1|0|1};
export const norm=(s:string)=>s.normalize('NFKC').trim().replace(/\s+/g,' ').toLowerCase();
export function checkOffer(v:Values){
 const rows:Row[]=[]; const add=(name:string,values:string,reason:string,state:Row['state'])=>rows.push({name,values,reason,state});
 const pair=(key:string,rule:string,name:string,always=false)=>{const a=v[key]?.trim()||'',b=v[rule]?.trim()||'';if(!a&&!b&&!always)return; const state=!a||!b?0:norm(a)===norm(b)?1:-1;add(name,`${a||'未填写'} ／ ${b||'未填写'}`,state===0?'缺少比对条件，待确认':name+(state===1?'相符':'与活动限定不符'),state)};
 pair('chosen','allowed','规格',true);pair('product','target','商品编号');pair('mine','member','会员资格');pair('delivery','region','配送范围');pair('order','subscription','订购方式');
 if(v.minimum||v.subtotal){const money=(s:string)=>/^\d+(?:\.\d{1,2})?$/.test((s||'').trim())?Math.round(Number(s)*100):NaN;const a=money(v.subtotal),b=money(v.minimum);const state=!Number.isSafeInteger(a)||!Number.isSafeInteger(b)?0:a>=b?1:-1;add('合资格小计 ／ 最低消费',`${v.subtotal||'未填写'} ／ ${v.minimum||'未填写'} USD`,state===0?'金额待确认':state===1?'达到门槛':'未达到最低消费',state)}
 if(v.end||v.now){const date=(s:string)=>/(?:Z|[+-]\d\d:\d\d)$/i.test(s||'')?Date.parse(s):NaN;const a=date(v.now),b=date(v.end);const state=!Number.isFinite(a+b)?0:a<b?1:-1;add('核对时间 ／ 截止时间',`${v.now||'未填写'} ／ ${v.end||'未填写'}`,state===0?'请确认时间与时区':state===1?'尚未截止':'已达截止',state)}
 add('自身资格','',v.eligibility==='no'?'至少一项不满足':v.eligibility==='yes'?'按你的填写，资格相符':'待确认',v.eligibility==='no'?-1:v.eligibility==='yes'?1:0);
 const title=rows.some(r=>r.state<0)?'有已知冲突':rows.some(r=>!r.state)?'仍有条件待确认':'已填条件相符';const step=v.type==='code'?'在官方结账页输入优惠码并应用。':v.type==='coupon'?'在商品页领取优惠券，再检查订单摘要。':v.type==='auto'?'自动活动无需输入优惠码，查看订单摘要是否列出减免。':'先确认活动要求输入优惠码、领取优惠券，还是自动应用。';return {rows,title,step,note:'以付款前订单摘要为准；未核实实际减免。'};
}
