import { createFileRoute } from "@tanstack/react-router";
import { Dashboard } from "@/components/legal/dashboard";
import { meta } from "@/components/legal/workspace";
export const Route = createFileRoute("/")({
  head:()=>meta('Compliance Overview','Monitor product analyses, source citations, specialist agents, and regulatory conflicts.'),
  component: Dashboard,
});
