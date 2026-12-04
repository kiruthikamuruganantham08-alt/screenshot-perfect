import { createFileRoute } from '@tanstack/react-router';
import { PortfolioPage } from '@/components/legal/reports';
import { meta } from '@/components/legal/workspace';
export const Route=createFileRoute('/architecture')({head:()=>meta('Compliance Architecture','Review rights-preserving data architecture, security policies, and implementation checklists.'),component:()=> <PortfolioPage view="architecture"/>});