import { createFileRoute } from '@tanstack/react-router';
import { AnalysisResult } from '@/components/legal/reports';
import { meta } from '@/components/legal/workspace';
export const Route=createFileRoute('/analyses/$id')({head:()=>meta('Product Analysis Report','Inspect statutory citations, conflict findings, architecture, policy specifications, and amendment impacts.'),component:Result});
function Result(){const {id}=Route.useParams();return <AnalysisResult id={id}/>;}