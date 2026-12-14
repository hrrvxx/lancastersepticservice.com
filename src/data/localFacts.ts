// Phase 2 local facts (2026-12-14, owner approved the Acton sample): sourced facts that only fit one town, plus
// county-specific FAQs per service. Shown only on indexed town x service pages (data/indexedLocal.ts), which also get
// a shorter shared section. Every fact links its public source; add nothing here without one.
import type { Faq } from './types';

export interface Source { label: string; url: string }
export interface Fact { text: string; source: Source }
export interface SourcedFaq extends Faq { source: Source }

const WIKI = (town: string): Source => ({ label: 'Wikipedia', url: `https://en.wikipedia.org/wiki/${town}` });
const LA_OWTS: Source = { label: 'LA County Public Health, onsite wastewater', url: 'http://publichealth.lacounty.gov/eh/business/onsite-wastewater-treatment-system.htm' };
const LA_REQS: Source = { label: 'LA County OWTS requirements (PDF)', url: 'http://publichealth.lacounty.gov/eh/docs/permit/onsite-wastewater-treatment-system-requirements-procedures.pdf' };
const LA_CARE: Source = { label: 'LA County septic care guide (PDF)', url: 'http://publichealth.lacounty.gov/eh/docs/business/how-to-care-septic-system.pdf' };
const LA_WATERWORKS: Source = { label: 'LA County Waterworks Districts', url: 'https://pw.lacounty.gov/core-service-areas/water-resources/waterworks-districts/' };
const STATE_OWTS: Source = { label: 'State Water Board OWTS Policy', url: 'https://www.waterboards.ca.gov/water_issues/programs/owts/owts_policy.html' };
const KERN_SEPTIC: Source = { label: 'Kern County Public Health, septic systems', url: 'https://www.kernpublichealth.com/environmental-health/waste/septic-systems' };
const KERN_SETBACKS: Source = { label: 'Kern County septic setbacks', url: 'https://www.kernpublichealth.com/environmental-health/waste/septic-systems/septic-system-setbacks' };

export const townFacts: Record<string, { county: 'la' | 'kern'; facts: Fact[] }> = {
  acton: { county: 'la', facts: [
    { text: 'Acton is a rural community of 7,431 people (2020 census) at about 2,710 ft, between the Sierra Pelona and San Gabriel Mountains, where many homes are ranch properties with horse facilities.', source: WIKI('Acton,_California') },
    { text: 'LA County Waterworks Districts list Acton among the communities they serve with water; wastewater on most rural lots is still treated on site.', source: LA_WATERWORKS },
  ] },
  'agua-dulce': { county: 'la', facts: [
    { text: 'Agua Dulce is an unincorporated community of 3,451 people (2020 census) at about 2,526 ft, spread over roughly 23 square miles northeast of Santa Clarita, so most homes sit on large lots with their own systems.', source: WIKI('Agua_Dulce,_California') },
  ] },
  'lake-hughes': { county: 'la', facts: [
    { text: 'Lake Hughes is a rural community of 544 people (2020 census) at about 3,228 ft in the Sierra Pelona Mountains and the Angeles National Forest, set beside Lake Hughes and Elizabeth Lake.', source: WIKI('Lake_Hughes,_California') },
  ] },
  'lake-los-angeles': { county: 'la', facts: [
    { text: 'Lake Los Angeles has 13,187 people (2020 census, up from 12,328 in 2010) at about 2,661 ft, 17 miles east of Palmdale\'s Civic Center in the Antelope Valley.', source: WIKI('Lake_Los_Angeles,_California') },
  ] },
  littlerock: { county: 'la', facts: [
    { text: 'Littlerock has 1,535 people (2020 census) at about 2,890 ft; together with Sun Village, the area locals call Littlerock is home to around 15,000.', source: WIKI('Littlerock,_California') },
  ] },
  palmdale: { county: 'la', facts: [
    { text: 'Palmdale is a city of 169,450 (2020 census) at about 2,657 ft in the Antelope Valley, with the San Gabriel Mountains separating it from the Los Angeles Basin.', source: WIKI('Palmdale,_California') },
  ] },
  rosamond: { county: 'kern', facts: [
    { text: 'Rosamond is an unincorporated community of 20,961 (2020 census) at about 2,517 ft in Kern County, just over the Los Angeles County line north of Lancaster.', source: WIKI('Rosamond,_California') },
    { text: 'Because Rosamond is in Kern County, its septic systems fall under Kern County Public Health\'s septic program, not Los Angeles County\'s.', source: KERN_SEPTIC },
    { text: 'Kern County sets minimum distances from water supply wells: 100 feet for a septic tank or disposal field and 150 feet for a seepage pit.', source: KERN_SETBACKS },
  ] },
};

const LA_FAQS: Record<string, SourcedFaq[]> = {
  'septic-tank-pumping': [
    { q: 'How often does LA County say to pump a septic tank?', a: 'LA County Public Health says household tanks are typically pumped every three to five years and inspected at least every three years; systems with pumps or float switches should be checked about once a year. We set your interval after seeing your tank.', source: LA_CARE },
    { q: 'I\'m adding an ADU or bedroom. Does that affect my septic?', a: 'Yes. LA County requires Public Health approval for added bedrooms, bathrooms or ADUs on septic, and a bigger household fills the tank faster. Pumping and checking the tank before you build shows what the current system is handling.', source: LA_OWTS },
  ],
  'septic-inspection': [
    { q: 'How often should a septic system be inspected in LA County?', a: 'LA County Public Health recommends an inspection at least every three years for a typical household system, and about once a year for systems with pumps, float switches or other mechanical parts.', source: LA_CARE },
    { q: 'Does adding a bedroom or ADU need a septic review?', a: 'In LA County it does: added bedrooms, bathrooms or ADUs on septic need prior Public Health approval. An inspection beforehand tells you how the existing tank and dispersal area are doing.', source: LA_OWTS },
  ],
  'septic-line-jetting': [
    { q: 'What clogs septic lines in the first place?', a: 'Grease, fats and food solids are the usual culprits. LA County Public Health advises limiting the garbage disposal, since it sends fats, grease and solids into the tank and on toward the drain field.', source: LA_CARE },
    { q: 'Can I pave or build over my drain field once the lines are clear?', a: 'No. LA County\'s septic rules say the dispersal field may not be covered with impervious material or paved over, because the soil has to breathe and absorb.', source: LA_REQS },
  ],
  'emergency-septic-service': [
    { q: 'When is a septic problem an emergency?', a: 'Sewage backing up into the house or wastewater surfacing in the yard. California\'s septic policy treats surfacing effluent as a sign of a failing system, so it should be handled right away rather than waiting.', source: STATE_OWTS },
    { q: 'Who approves the fix if my system has failed?', a: 'In LA County, repairs and replacements of septic systems are reviewed by Public Health\'s Environmental Health program. Emergency pumping can relieve a backup while the long-term repair is planned and approved.', source: LA_OWTS },
  ],
  'septic-repair': [
    { q: 'Does a septic repair in LA County need county approval?', a: 'Many do. LA County Public Health reviews septic designs, repairs and replacements and inspects installations before final approval. We tell you up front when a repair falls into that process.', source: LA_OWTS },
    { q: 'Can a repaired drain field be paved or built over?', a: 'No. LA County\'s rules say the dispersal field may not be covered with impervious material or paved over.', source: LA_REQS },
  ],
  'septic-tank-locating': [
    { q: 'Why would I need my septic tank located?', a: 'To pump or inspect it without digging up the yard, and for any county paperwork: LA County site plans must show the system\'s location, setbacks, structures and drainage.', source: LA_REQS },
    { q: 'I have a private well. Does the tank location matter?', a: 'Yes. LA County site plans must show any water well within 200 feet of the dispersal system, so knowing exactly where the tank and field sit matters on well properties.', source: LA_REQS },
  ],
};

const KERN_FAQS: Record<string, SourcedFaq[]> = {
  'septic-inspection': [
    { q: 'Is Rosamond under LA County or Kern County septic rules?', a: 'Kern County. Rosamond septic systems fall under Kern County Public Health\'s septic program, which sets the standards for approval, installation and operation.', source: KERN_SEPTIC },
    { q: 'How far must my septic system be from a well in Kern County?', a: 'Kern County\'s minimums are 100 feet from a water supply well for a septic tank or disposal field and 150 feet for a seepage pit. An inspection can confirm where your components sit.', source: KERN_SETBACKS },
  ],
};

export function localFaqs(town: string, service: string): SourcedFaq[] {
  const t = townFacts[town];
  if (!t) return [];
  return (t.county === 'kern' ? KERN_FAQS : LA_FAQS)[service] ?? [];
}
