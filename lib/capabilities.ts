import type { CapabilityContract, CapabilityRunner } from "./capability-runtime";


import fields from './offer-fields.json';
import {checkOffer, type Values} from './compare-offer';

export const compareOffer = (values: Values) => checkOffer(values);
export const capabilityContracts: CapabilityContract[] = [{
  id: 'compare-offer', title: '逐项核对', summary: '对照商品规格与优惠条件', operation: 'compare',
  params: {}, execution: 'client', privacy: 'in-browser', privacyNote: '只在浏览器中核对。',
  inputs: fields.map(f => ({...f, kind: f.options ? 'select' : 'text'})),
  outputs: [{kind:'text', label:'核对摘要'}], states: {idle:'先填写核对条件', working:'正在核对', success:'核对完成', error:'无法核对', empty:'先填写核对条件'},
  validation: [], limits: {}, telemetry: ['task_start','task_complete','export']
}];

export const capabilityRunners: Record<string, CapabilityRunner> = {
  'compare-offer': async values => {
    const input: Values = {};
    for (const f of fields) { const v = values[f.id]; if (typeof v === 'string') input[f.id] = v; }
    if (!Object.values(input).some(v => v.trim() && v !== 'unknown')) return {status:'empty', message:'先填写核对条件'};
    const r = compareOffer(input);
    return {status:'success', message:r.title, text:[r.title,...r.rows.map(row => `${row.name}：${row.values}　${row.reason}`),r.step,r.note].join('\n')};
  }

};

export function capabilityById(id?: string): CapabilityContract | undefined {
  return id ? capabilityContracts.find((contract) => contract.id === id) : undefined;
}
