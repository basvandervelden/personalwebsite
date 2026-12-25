import categories from './publication-categories.json' with { type: 'json' };

// Independent, reviewable publication types; CV bibliographic records remain immutable.
const conferencePapers = new Set(categories.fullConferencePapers);
const conferenceAbstracts = new Set(categories.conferenceAbstractsPosters);
const journalAbstracts = new Set(categories.journalMeetingAbstracts);
const journalTechnicalReports = new Set(categories.journalTechnicalReports || []);
const nonResearchJournalOutputs = new Set(categories.journalNonResearchOutputs);
export const supersededPreprints = categories.supersededPreprints || {};

export const publicationGroups = [
  {key:'journal',label:'Journal papers'},
  {key:'conferencePaper',label:'Full conference papers'},
  {key:'conferenceAbstract',label:'Conference presentations and posters'},
  {key:'other',label:'Other publications'}
];

export function isSupersededPreprint(entry) {
  return entry?.publicationType === 'Preprint'
    && Object.hasOwn(supersededPreprints,entry.id);
}

export function publicationSection(entry) {
  if (journalAbstracts.has(entry.id) || conferenceAbstracts.has(entry.id)) return 'conferenceAbstract';
  if (conferencePapers.has(entry.id)) return 'conferencePaper';
  if (journalTechnicalReports.has(entry.id) && entry.publicationType === 'Technical report') return 'journal';
  if (entry.publicationType === 'Journal article' && !nonResearchJournalOutputs.has(entry.id)) return 'journal';
  return 'other';
}

export function publicationDisplayType(entry) {
  const section=publicationSection(entry);
  if (section === 'conferenceAbstract' && /oral presentation/i.test(entry.meta || ''))
    return 'Conference oral presentation';
  return nonResearchJournalOutputs.has(entry.id) ? 'Event report'
    : journalAbstracts.has(entry.id) ? 'Conference abstract'
    : section === 'conferencePaper' ? 'Full conference paper'
    : section === 'conferenceAbstract' ? 'Conference abstract / poster'
    : entry.publicationType === 'Conference contribution' ? 'Conference contribution (format to verify)'
    : entry.publicationType || 'Other scholarly output';
}
