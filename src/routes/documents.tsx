import { createFileRoute } from '@tanstack/react-router';
import { DocumentsPage } from '@/components/legal/documents-view';
import { meta } from '@/components/legal/workspace';
export const Route=createFileRoute('/documents')({validateSearch:(s:Record<string,unknown>)=>({q:typeof s['q']==='string'?s['q']:''}),head:()=>meta('Legal Document Corpus','Upload private legal documents, inspect exact provisions, and search your versioned corpus.'),component:Documents});
function Documents(){const {q}=Route.useSearch();return <DocumentsPage initialQuery={q}/>;}