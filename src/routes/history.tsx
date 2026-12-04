import { createFileRoute } from '@tanstack/react-router';
import { HistoryPage } from '@/components/legal/reports';
import { meta } from '@/components/legal/workspace';
export const Route=createFileRoute('/history')({head:()=>meta('Analysis History','Review your saved compliance-engineering drafts and amendment re-evaluations.'),component:HistoryPage});