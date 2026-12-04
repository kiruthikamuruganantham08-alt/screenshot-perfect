import { createFileRoute } from '@tanstack/react-router';
import { Analyzer } from '@/components/legal/analyzer';
import { meta } from '@/components/legal/workspace';
export const Route=createFileRoute('/analyzer')({head:()=>meta('Product Feature Analyzer','Analyze proposed product features with five source-grounded specialist agents.'),component:Analyzer});