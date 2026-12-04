import { z } from 'zod';
export const disclaimer = 'This platform generates compliance-engineering drafts for informational and technical planning purposes. It does not provide formal legal counsel or replace qualified legal professionals.';
export const mandatoryRights = ['Right to erasure, where applicable', 'Mandatory breach notification requirements and deadlines', 'Data subject rights', 'Mandatory regulatory obligations'];
export const agents = [
 { name: 'Feature Analyzer', task: 'Maps product features to data processing activities', icon: 'scan' },
 { name: 'Legal Research', task: 'Retrieves provisions from your legal corpus', icon: 'book' },
 { name: 'Conflict Detection', task: 'Identifies conflicts and operational tensions', icon: 'conflict' },
 { name: 'Architecture Designer', task: 'Designs rights-preserving technical solutions', icon: 'architecture' },
 { name: 'Amendment Monitor', task: 'Evaluates changes and emerging compliance risks', icon: 'monitor' },
];
export const provisionSchema = z.object({ id: z.string(), section: z.string(), text: z.string(), framework: z.string(), region: z.string(), fictional: z.boolean() });
export type Provision = z.infer<typeof provisionSchema>;
export const citationSchema = z.object({ sourceId: z.string(), section: z.string(), text: z.string() });
export const conflictSchema = z.object({ id: z.string(), framework: z.string(), sectionA: z.string(), sectionB: z.string(), wording: z.string(), nature: z.enum(['Legal conflict','Operational tension','Unresolved question']), explanation: z.string(), workaround: z.string() });
export const reportSchema = z.object({ summary: z.string(), activities: z.array(z.string()), citations: z.array(citationSchema), conflicts: z.array(conflictSchema), architecture: z.array(z.string()), policies: z.array(z.string()), checklist: z.array(z.string()), amendmentImpact: z.string(), legalReview: z.boolean() });
export type Report = z.infer<typeof reportSchema>;
export type Citation = z.infer<typeof citationSchema>;
export type CheckedCitation = Citation & { status: 'Verified source match' | 'Fictional sample' | 'Unverified — legal review required' };
export function verifyCitation(citation: Citation, sources: Provision[]): CheckedCitation {
 const source = sources.find(s => s.id === citation.sourceId && s.section === citation.section && s.text === citation.text);
 return { ...citation, status: source ? source.fictional ? 'Fictional sample' : 'Verified source match' : 'Unverified — legal review required' };
}
export function extractSections(text: string): { section: string; text: string }[] {
 const matches = [...text.matchAll(/(?:^|\n)\s*((?:Section|Article|Sec\.)\s+\d+[A-Za-z]?(?:[.()-]\d+)*[^\n]*)/gi)];
 if (!matches.length) return [{section:'Unnumbered source excerpt — legal review required',text:text.trim()}];
 return matches.map((m,i) => { const start = (m.index ?? 0) + m[0].indexOf(m[1] ?? ''); const body = text.slice(start,matches[i+1]?.index ?? text.length).trim(); return {section:m[1]?.match(/^(?:Section|Article|Sec\.)\s+\d+[A-Za-z]?(?:[.()-]\d+)*/i)?.[0] ?? 'Unnumbered', text:body}; });
}
export function cosine(a: number[], b: number[]): number { if(a.length !== b.length || !a.length) return 0; let dot=0, aa=0,bb=0; for(let i=0;i<a.length;i++){const x=a[i]??0,y=b[i]??0;dot+=x*y;aa+=x*x;bb+=y*y;} return aa&&bb?dot/Math.sqrt(aa*bb):0; }
export const sampleProvisions: Provision[] = [
 {id:'sample-1',section:'Section 12',text:'Section 12. Personal information shall be stored within the territory of Example Region A.',framework:'Fictional Data Protection Code',region:'Example Region A',fictional:true},
 {id:'sample-2',section:'Article 8',text:'Article 8. An individual may request erasure of their personal information, subject to mandatory lawful retention.',framework:'Fictional Digital Rights Act',region:'Example Region B',fictional:true},
 {id:'sample-3',section:'Section 24',text:'Section 24. A controller shall notify the competent authority of a personal data breach within 72 hours of awareness.',framework:'Fictional Data Protection Code',region:'Example Region A',fictional:true},
];
export const sampleReport: Report = {summary:'A cross-border customer analytics feature processes account identifiers and behavioral events. Regional isolation and a dedicated rights-management service are recommended for this fictional scenario.',activities:['Collection of behavioral events','Regional storage and retention','Cross-border access for audit'],citations:sampleProvisions.map(s=>({sourceId:s.id,section:s.section,text:s.text})),conflicts:[{id:'CF-001',framework:'Fictional Data Protection Code × Fictional Digital Rights Act',sectionA:'Section 12',sectionB:'Article 8',wording:sampleProvisions[0]?.text ?? '',nature:'Operational tension',explanation:'Regional storage and erasure can coexist, but global analytics requires coordinated regional deletion. This is not an actual legal conflict.',workaround:'Regional data planes with federated aggregate analytics and an erasure coordinator.'},{id:'CF-002',framework:'Fictional Data Protection Code',sectionA:'Section 24',sectionB:'Section 12',wording:sampleProvisions[2]?.text ?? '',nature:'Unresolved question',explanation:'The sample corpus does not establish whether cross-border incident audit access is permitted. Legal review is required.',workaround:'Local incident evidence vaults with scoped regulator access; preserve the 72-hour fictional notification deadline.'}],architecture:['Regional data planes → encrypted local stores','Rights gateway → verified erasure requests → regional deletion coordinator','Audit access → time-bound permissions → immutable access log','Security → encryption at rest and in transit → region-local key management'],policies:['Preserve applicable erasure and all data-subject rights.','Never delay mandatory breach reporting for operational convenience.','Permit audit access only after jurisdiction-specific review.'],checklist:['Document lawful processing purposes','Define regional retention schedules','Implement erasure across backups and downstream systems','Test incident notification deadlines','Obtain qualified legal review'],amendmentImpact:'No simulated amendment applied. All provisions in this report are fictional samples, not actual laws.',legalReview:true};
export type Analysis = {id:string;product:string;feature:string;regions:string[];sectors:string[];status:string;outputs:unknown;created_at:string;parent_id:string|null};
export type LegalDocument = {id:string;name:string;framework:string;region:string;version:number;original_text:string;storage_path:string;created_at:string};
export type Amendment = {id:string;title:string;section:string;text:string;previous_text:string;version:number;created_at:string;document_id:string};
export function readReport(outputs: unknown): Report | null { const r=z.record(z.string(),z.unknown()).safeParse(outputs); if(!r.success)return null; const report=reportSchema.safeParse(r.data['4']); return report.success?report.data:null; }
export function readSources(outputs: unknown): Provision[] {const r=z.record(z.string(),z.unknown()).safeParse(outputs);return r.success?z.array(provisionSchema).safeParse(r.data['sources']).data??[]:[];}
