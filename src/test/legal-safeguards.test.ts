import { describe,expect,it } from 'vitest';
import { verifyCitation, mandatoryRights, sampleProvisions, extractSections } from '@/lib/legal/core';
describe('Legal safeguards',()=>{
 const source={id:'uploaded-1',section:'Article 17',text:'Article 17. A person has the right to erasure.',framework:'Uploaded source',region:'European Union',fictional:false};
 it('verifies only an exact text and section match',()=>{expect(verifyCitation({sourceId:'uploaded-1',section:'Article 17',text:source.text},[source]).status).toBe('Verified source match');});
 it('rejects modified statutory wording',()=>{expect(verifyCitation({sourceId:'uploaded-1',section:'Article 17',text:'A person may have the right to erasure.'},[source]).status).toBe('Unverified — legal review required');});
 it('rejects the wrong section identifier',()=>{expect(verifyCitation({sourceId:'uploaded-1',section:'Article 18',text:source.text},[source]).status).toBe('Unverified — legal review required');});
 it('never verifies fictional provisions as actual legal sources',()=>{const s=sampleProvisions[0];if(!s)throw new Error('Missing fictional sample');expect(verifyCitation({sourceId:s.id,section:s.section,text:s.text},sampleProvisions).status).toBe('Fictional sample');});
 it('preserves the right to erasure where applicable',()=>{expect(mandatoryRights).toContain('Right to erasure, where applicable');});
 it('preserves breach notification requirements and deadlines',()=>{expect(mandatoryRights).toContain('Mandatory breach notification requirements and deadlines');});
 it('preserves data subject rights',()=>{expect(mandatoryRights).toContain('Data subject rights');});
 it('preserves mandatory regulatory obligations',()=>{expect(mandatoryRights).toContain('Mandatory regulatory obligations');});
 it('extracts verbatim sections without rewriting wording',()=>{const text='Section 12. Store locally.\nSection 24. Notify within 72 hours.';expect(extractSections(text)).toEqual([{section:'Section 12',text:'Section 12. Store locally.'},{section:'Section 24',text:'Section 24. Notify within 72 hours.'}]);});
});