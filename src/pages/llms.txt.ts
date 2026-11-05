import type { APIRoute } from 'astro';
import { site } from '../data/site';
import { services } from '../data/services';
import { areas } from '../data/areas';

// llms.txt (https://llmstxt.org): plain-language summary for AI assistants, built from site data.
export const GET: APIRoute = () => {
  const lines = [
    `# ${site.name}`,
    '',
    `> ${site.description} Serving ${site.city}, ${site.stateAbbr} and ${areas.length - 1} nearby communities.`,
    '',
    `- Phone: ${site.phoneDisplay}`,
    `- Service area: ${areas.map(a => a.name).join(', ')} (${site.state})`,
    '',
    '## Services',
    ...services.map(s => `- [${s.name}](${site.url}/services/${s.slug}): ${s.metaDescription}`),
    '',
    '## Guides',
    `- [Septic Cost Guide 2026: Pumping, Repair, Install & More](${site.url}/cost-guide): How much does septic tank pumping cost? 2026 national price ranges for pumping, inspections, repairs, leach fields and new systems, with sources.`,
    '',
    '## Service areas',
    ...areas.map(a => `- [${a.name}](${site.url}/service-areas/${a.slug})`),
    '',
  ];
  return new Response(lines.join(String.fromCharCode(10)), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
