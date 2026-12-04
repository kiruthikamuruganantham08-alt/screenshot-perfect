import { createFileRoute } from '@tanstack/react-router';
import { PortfolioPage } from '@/components/legal/reports';
import { meta } from '@/components/legal/workspace';
export const Route=createFileRoute('/conflicts')({head:()=>meta('Legal Conflict Matrix','Compare sourced statutory obligations, operational tensions, and unresolved legal questions.'),component:()=> <PortfolioPage view="conflicts"/>});