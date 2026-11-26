// FAQs answering the top questions people ask ChatGPT and Google AI Overviews about septic systems
// (engine/data/ai-questions-lancastersepticservice.com.csv, DataForSEO AI Optimization, 2026-11-25).
// Service FAQs render only on the main /services/<slug> page (not city x service pages) to avoid duplicate text.
// Facts follow US EPA septic guidance (epa.gov/septic). No prices here: cost answers live in the cost guide.
import type { Faq } from './types';

export const aiHomeFaqs: Faq[] = [
  { q: 'How does a septic system work?', a: 'Wastewater from the house flows into a buried septic tank. Heavy solids sink to the bottom as sludge, while grease and oils float to the top as scum, and bacteria in the tank break down part of the solids. The liquid in the middle flows out to a leach field or seepage pit, where it soaks into the soil and the soil filters and treats it. Regular pumping removes the sludge and scum before they reach the drainage side.' },
];

export const aiServiceFaqs: Record<string, Faq[]> = {
  'septic-tank-pumping': [
    { q: 'How often does a 1,000-gallon septic tank need to be pumped?', a: 'For a typical household, a 1,000-gallon tank is usually pumped every three to five years, in line with EPA guidance. More people in the house, a garbage disposal or a tank that is small for the home shortens that. Our crew notes the sludge and scum levels at each pump-out so you can plan the next one around how fast your tank actually fills.' },
    { q: 'Can a septic tank go 20 years without being pumped?', a: 'In a very lightly used home it can happen, but it is a gamble. The EPA says most household tanks need pumping every three to five years. Sludge and scum build up the whole time, and once they get close to the outlet, solids wash into the leach field or seepage pit and clog it, which costs far more to fix than a pump-out. If your tank has gone that long, have it pumped and checked soon.' },
    { q: 'What is the worst thing for a septic tank?', a: 'Anything that does not break down, or that kills the bacteria in the tank. Baby wipes and other wet wipes, paper towels, diapers, feminine products, cooking grease, coffee grounds and cat litter build up as solids. Paint, solvents, drain cleaners and heavy use of bleach harm the bacteria. Sending a lot of water at once, like several loads of laundry back to back, can also push solids out to the leach field.' },
    { q: 'What eats the sludge in a septic tank?', a: 'Bacteria that arrive naturally with household wastewater break down part of the organic solids. They cannot digest everything, so sludge still builds up over time, which is why the tank needs regular pumping. The EPA says additives sold to boost this process are not needed for a normal household system, and some can even harm it.' },
  ],
};

export const aiCostFaqs: Faq[] = [];
