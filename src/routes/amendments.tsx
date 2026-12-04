import { createFileRoute } from '@tanstack/react-router';
import { AmendmentsPage } from '@/components/legal/amendments';
import { meta } from '@/components/legal/workspace';
export const Route=createFileRoute('/amendments')({head:()=>meta('Regulatory Amendment Simulator','Simulate amendments, version source provisions, and re-evaluate affected product specifications.'),component:AmendmentsPage});