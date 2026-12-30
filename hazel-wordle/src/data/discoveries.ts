import { Discovery } from '../types';
import {
  PAPER_WORDS,
  WORDS_PER_PAPER,
  WORDS_PER_CHAPTER,
  CHAPTERS_PER_PAPER,
  getSelectedPaperWords,
} from './paperWords';
import { REPUBLIC_BASE_PAPERS } from './republicPapers';

export { WORDS_PER_PAPER, WORDS_PER_CHAPTER, CHAPTERS_PER_PAPER, getSelectedPaperWords };

export const PAPERS_PER_LEVEL = 10;
export const WORDS_PER_LEVEL = PAPERS_PER_LEVEL * WORDS_PER_PAPER;

/** Base research papers — one entry per paper. Primary word comes from PAPER_WORDS. */
export const BASE_PAPERS: Discovery[] = [
  {
    id: 'paper-narrative-truth',
    levelNumber: 1,
    wordIndex: 1,
    word: 'TRUTH',
    title: 'The narrative truth about scientific misinformation',
    field: 'HCI & Computing',
    journal: 'PNAS (2021)',
    journalCategory: 'PNAS',
    authors: 'Dahlstrom, M. F.',
    doi: '10.1073/pnas.1914085117',
    openAccessUrl: 'https://www.pnas.org/doi/10.1073/pnas.1914085117',
    institution: 'Iowa State University, Greenlee School of Journalism and Communication',
    year: 2021,
    breakthroughSummary:
      'Science and storytelling judge truth differently: science seeks general patterns that match the external world, while narratives search for meaning in particular human experience — a gap that can both spread and counter scientific misinformation.',
    keyTakeaway:
      'Accurate science can travel farther when it is given narrative meaning, rather than treated as the opposite of storytelling.',
    academicWriting: PAPER_WORDS['paper-narrative-truth'][0].academicWriting,
    difficulty: 'Super Easy Starter',
    clueHint: PAPER_WORDS['paper-narrative-truth'][0].clueHint,
  },
  {
    id: 'paper-social-media-harm',
    levelNumber: 1,
    wordIndex: 2,
    word: 'HARMS',
    title:
      '"Social Media Killed Our Generation": Teenagers\' Felt Experiences of Harm on Social Media',
    field: 'HCI & Computing',
    journal: 'ACM CHI (2026)',
    journalCategory: 'ACM CHI',
    authors: 'Gairola, R., Gray, C. M., Dong, J., Jeong, K. J., Otenen, E., Sarria, J. J.',
    doi: '10.1145/3772318.3791519',
    openAccessUrl: 'https://dl.acm.org/doi/10.1145/3772318.3791519',
    institution: 'Indiana University Bloomington',
    year: 2026,
    breakthroughSummary:
      'Teenagers describe social media harm as a felt, everyday experience shaped by platform design — not only as abstract risk statistics.',
    keyTakeaway:
      "Design change must take teens' lived accounts of harm as seriously as engagement metrics.",
    academicWriting: PAPER_WORDS['paper-social-media-harm'][0].academicWriting,
    difficulty: 'Easy Starter',
    clueHint: PAPER_WORDS['paper-social-media-harm'][0].clueHint,
  },
  {
    id: 'paper-emotional-arousal',
    levelNumber: 1,
    wordIndex: 3,
    word: 'PULSE',
    title:
      'Emotional arousal enhances narrative memories through functional integration of large-scale brain networks',
    field: 'Neuroscience & AI',
    journal: 'Nature Human Behaviour (2025)',
    journalCategory: 'Nature',
    authors: 'Park, J. S., Gollapudi, K., Ke, J., Nau, M., Pappas, I., Leong, Y. C.',
    doi: '10.1038/s41562-025-02315-1',
    openAccessUrl: 'https://www.nature.com/articles/s41562-025-02315-1',
    institution: 'Multiple neuroimaging labs',
    year: 2025,
    breakthroughSummary:
      'Emotional arousal during narrative perception strengthens whole-brain network integration, which predicts how faithfully people later recall the story.',
    keyTakeaway:
      'Feeling is not noise in memory — arousal helps bind brain networks that encode lasting narrative memory.',
    academicWriting: PAPER_WORDS['paper-emotional-arousal'][0].academicWriting,
    difficulty: 'Core Academic',
    clueHint: PAPER_WORDS['paper-emotional-arousal'][0].clueHint,
  },
  {
    id: 'paper-narrative-transport',
    levelNumber: 1,
    wordIndex: 4,
    word: 'ENTER',
    title: 'Transportation into Narrative Worlds',
    field: 'HCI & Computing',
    journal: 'Springer (2021)',
    journalCategory: 'Springer',
    authors: 'Green, M. C.',
    doi: '10.1007/978-3-030-63614-2_6',
    openAccessUrl: 'https://link.springer.com/chapter/10.1007/978-3-030-63614-2_6',
    institution: 'University at Buffalo',
    year: 2021,
    breakthroughSummary:
      'Narrative transportation — feeling lost in a story — reduces counterarguing and increases story-consistent beliefs, attitudes, and enjoyment.',
    keyTakeaway:
      'Entertainment-education works when audiences are transported into accurate story worlds.',
    academicWriting: PAPER_WORDS['paper-narrative-transport'][0].academicWriting,
    difficulty: 'Core Academic',
    clueHint: PAPER_WORDS['paper-narrative-transport'][0].clueHint,
  },
  {
    id: 'paper-nature-exposure',
    levelNumber: 1,
    wordIndex: 5,
    word: 'GREEN',
    title:
      'The benefits of nature exposure: The need for research that better informs implementation',
    field: 'Climate & Earth Systems',
    journal: 'PNAS (2023)',
    journalCategory: 'PNAS',
    authors: 'Marvier, M., Kareiva, P., Felix, D., Ferrante, B. J., Billington, M. B.',
    doi: '10.1073/pnas.2304126120',
    openAccessUrl: 'https://www.pnas.org/doi/10.1073/pnas.2304126120',
    institution: 'Santa Clara University; Aquarium of the Pacific',
    year: 2023,
    breakthroughSummary:
      'Nature exposure benefits are promising, but implementation needs clearer evidence on dose, place, access, and for whom benefits hold.',
    keyTakeaway:
      'Green interventions should be guided by research that matches real-world decisions, not only lab effects.',
    academicWriting: PAPER_WORDS['paper-nature-exposure'][0].academicWriting,
    difficulty: 'Easy Starter',
    clueHint: PAPER_WORDS['paper-nature-exposure'][0].clueHint,
  },
  {
    id: 'paper-helical-design',
    levelNumber: 1,
    wordIndex: 6,
    word: 'ATOMS',
    title: 'Rational design of helical architectures',
    field: 'Materials & Chemistry',
    journal: 'PNAS (2009)',
    journalCategory: 'PNAS',
    authors: 'Chakrabarti, D., Fejer, S. N., Wales, D. J.',
    doi: '10.1073/pnas.0906676106',
    openAccessUrl: 'https://www.pnas.org/doi/10.1073/pnas.0906676106',
    institution: 'University of Cambridge',
    year: 2009,
    breakthroughSummary:
      'Helical structures can self-assemble from achiral building blocks when competing interaction length scales guide packing, as in DNA-inspired design.',
    keyTakeaway:
      'Understanding noncovalent length-scale competition enables rational design of helical materials.',
    academicWriting: PAPER_WORDS['paper-helical-design'][0].academicWriting,
    difficulty: 'Advanced Frontier',
    clueHint: PAPER_WORDS['paper-helical-design'][0].clueHint,
  },
  {
    id: 'paper-hollywood-diversity',
    levelNumber: 1,
    wordIndex: 7,
    word: 'FILMS',
    title:
      'Measuring diversity in Hollywood through the large-scale computational analysis of film',
    field: 'HCI & Computing',
    journal: 'PNAS (2024)',
    journalCategory: 'PNAS',
    authors: 'Bamman, D., Samberg, R., So, R. J., Zhou, N.',
    doi: '10.1073/pnas.2409770121',
    openAccessUrl: 'https://www.pnas.org/doi/10.1073/pnas.2409770121',
    institution: 'UC Berkeley; McGill University',
    year: 2024,
    breakthroughSummary:
      'Large-scale computational analysis of digitized films confirms rising on-screen diversity in Hollywood, with the largest gains after 2010.',
    keyTakeaway:
      'Film representation can now be measured at scale, turning cultural claims into empirical findings.',
    academicWriting: PAPER_WORDS['paper-hollywood-diversity'][0].academicWriting,
    difficulty: 'Core Academic',
    clueHint: PAPER_WORDS['paper-hollywood-diversity'][0].clueHint,
  },
  {
    id: 'paper-cinematic-tech',
    levelNumber: 1,
    wordIndex: 8,
    word: 'SHOTS',
    title: 'Cinematic Techniques: Shaping Viewer Perception and Emotion',
    field: 'Neuroscience & AI',
    journal: 'Research Journal (2025)',
    journalCategory: 'Journal',
    authors: 'Nyiramukama, D. K.',
    doi: '10.59298/RIJCIAM/2025/4/2/28/33',
    openAccessUrl:
      'https://www.researchgate.net/publication/388452855_Cinematic_Techniques_Shaping_Viewer_Perception_and_Emotion',
    institution: 'Kampala International University',
    year: 2025,
    breakthroughSummary:
      'Lighting, color, editing, and sound work together to guide perception and emotional engagement across film genres.',
    keyTakeaway:
      'Cinematic craft is a psychology of attention and feeling, not only an aesthetic toolkit.',
    academicWriting: PAPER_WORDS['paper-cinematic-tech'][0].academicWriting,
    difficulty: 'Easy Starter',
    clueHint: PAPER_WORDS['paper-cinematic-tech'][0].clueHint,
  },
  {
    id: 'paper-film-adapt',
    levelNumber: 1,
    wordIndex: 9,
    word: 'NOVEL',
    title:
      'Transformation in Film Adaptations: From Text to Visual and Auditory Experience',
    field: 'HCI & Computing',
    journal: 'Media Conference (2025)',
    journalCategory: 'Journal',
    authors: 'Zhou, Y.',
    doi: '10.33422/mcfconf.v1i1.800',
    openAccessUrl:
      'https://www.researchgate.net/publication/395707342_Transformation_in_Film_Adaptations_From_Text_to_Visual_and_Auditory_Experience',
    institution: 'Film and media studies',
    year: 2025,
    breakthroughSummary:
      'Film adaptation is sensory reimagining: sound and image remake literary meaning rather than merely translating text.',
    keyTakeaway:
      'Adaptation creates a new embodied experience of the story across sight and sound.',
    academicWriting: PAPER_WORDS['paper-film-adapt'][0].academicWriting,
    difficulty: 'Core Academic',
    clueHint: PAPER_WORDS['paper-film-adapt'][0].clueHint,
  },
  {
    id: 'paper-mind-the-gap',
    levelNumber: 1,
    wordIndex: 10,
    word: 'CHASM',
    title:
      'Mind the Gap: Why do people act environmentally and what are the barriers to pro-environmental behavior?',
    field: 'Climate & Earth Systems',
    journal: 'Environmental Education Research (2002)',
    journalCategory: 'Journal',
    authors: 'Kollmuss, A., Agyeman, J.',
    doi: '10.1080/13504620220145401',
    openAccessUrl: 'https://doi.org/10.1080/13504620220145401',
    institution: 'Tufts University, Medford, MA',
    year: 2002,
    breakthroughSummary:
      'Environmental knowledge and awareness do not reliably produce pro-environmental action: internal motives, external constraints, and competing wants sit between concern and behavior, and no single diagram is offered as a complete explanation.',
    keyTakeaway:
      'Education that only supplies information will not close the knowledge–action gap; barriers and motives have to be designed for together.',
    academicWriting: PAPER_WORDS['paper-mind-the-gap'][0].academicWriting,
    difficulty: 'Core Academic',
    clueHint: PAPER_WORDS['paper-mind-the-gap'][0].clueHint,
  },
  ...REPUBLIC_BASE_PAPERS.map((paper) => ({
    ...paper,
    levelNumber: 2,
    wordIndex: 1,
    word: PAPER_WORDS[paper.id][0].word,
    academicWriting: PAPER_WORDS[paper.id][0].academicWriting,
    clueHint: PAPER_WORDS[paper.id][0].clueHint,
  })),
];

BASE_PAPERS.forEach((paper, index) => {
  paper.levelNumber = Math.floor(index / PAPERS_PER_LEVEL) + 1;
  paper.wordIndex = (index % PAPERS_PER_LEVEL) + 1;
  const first = getSelectedPaperWords(paper.id)[0];
  if (first) {
    paper.word = first.word;
    paper.clueHint = first.clueHint;
    paper.academicWriting = first.academicWriting;
  }
});

function expandPapersToWordChallenges(basePapers: Discovery[]): Discovery[] {
  const expanded: Discovery[] = [];

  for (const paper of basePapers) {
    const paperIndex = paper.wordIndex;
    const wordEntries = getSelectedPaperWords(paper.id).slice(0, WORDS_PER_PAPER);

    wordEntries.forEach((entry, idx) => {
      const chapterIndex = Math.floor(idx / WORDS_PER_CHAPTER) + 1;
      expanded.push({
        ...paper,
        id: `${paper.id}-k${idx + 1}`,
        paperId: paper.id,
        paperIndex,
        wordInPaperIndex: idx + 1,
        chapterIndex,
        chapterTitle: entry.chapterTitle,
        wordIndex: (paperIndex - 1) * WORDS_PER_PAPER + idx + 1,
        word: entry.word,
        clueHint: entry.clueHint,
        academicWriting: entry.academicWriting,
      });
    });
  }

  return expanded;
}

/** Flat list of all word challenges (multiple words per paper). */
export const SCIENTIFIC_DISCOVERIES: Discovery[] = expandPapersToWordChallenges(BASE_PAPERS);

export const TOTAL_WORDS = SCIENTIFIC_DISCOVERIES.length;

export function getPapersForLevel(levelNumber: number): Discovery[] {
  return BASE_PAPERS.filter(p => p.levelNumber === levelNumber);
}

export function getWordsForPaper(paperId: string): Discovery[] {
  return SCIENTIFIC_DISCOVERIES.filter(d => d.paperId === paperId);
}

export const ACADEMIC_DISCIPLINE_COLORS: {
  [key: string]: { bg: string; text: string; border: string; badge: string };
} = {
  'Quantum & Physics': {
    bg: 'bg-cyan-50',
    text: 'text-cyan-900',
    border: 'border-cyan-200',
    badge: 'bg-cyan-100 text-cyan-800',
  },
  'Biotechnology & Genomics': {
    bg: 'bg-emerald-50',
    text: 'text-emerald-900',
    border: 'border-emerald-200',
    badge: 'bg-emerald-100 text-emerald-800',
  },
  'Neuroscience & AI': {
    bg: 'bg-indigo-50',
    text: 'text-indigo-900',
    border: 'border-indigo-200',
    badge: 'bg-indigo-100 text-indigo-800',
  },
  'Astrophysics & Space': {
    bg: 'bg-violet-50',
    text: 'text-violet-900',
    border: 'border-violet-200',
    badge: 'bg-violet-100 text-violet-800',
  },
  'Climate & Earth Systems': {
    bg: 'bg-teal-50',
    text: 'text-teal-900',
    border: 'border-teal-200',
    badge: 'bg-teal-100 text-teal-800',
  },
  'Materials & Chemistry': {
    bg: 'bg-amber-50',
    text: 'text-amber-900',
    border: 'border-amber-300',
    badge: 'bg-amber-100 text-amber-900 border-amber-300',
  },
  'HCI & Computing': {
    bg: 'bg-blue-50',
    text: 'text-blue-900',
    border: 'border-blue-200',
    badge: 'bg-blue-100 text-blue-800',
  },
  'Philosophy & Classics': {
    bg: 'bg-stone-50',
    text: 'text-stone-900',
    border: 'border-stone-300',
    badge: 'bg-stone-100 text-stone-800',
  },
};

export const JOURNAL_THEMES: {
  [key: string]: { name: string; badge: string; color: string; iconLabel: string };
} = {
  Nature: {
    name: 'Nature Journal Portfolio',
    badge: 'bg-rose-100 text-rose-800 border-rose-200',
    color: 'text-rose-700',
    iconLabel: 'Nature',
  },
  Science: {
    name: 'Science (AAAS)',
    badge: 'bg-amber-100 text-amber-900 border-amber-300',
    color: 'text-amber-700',
    iconLabel: 'Science',
  },
  Cell: {
    name: 'Cell Press (Cell & Neuron)',
    badge: 'bg-indigo-100 text-indigo-900 border-indigo-200',
    color: 'text-indigo-700',
    iconLabel: 'Cell',
  },
  'ACM CHI': {
    name: 'ACM CHI (Human-Computer Interaction)',
    badge: 'bg-blue-100 text-blue-800 border-blue-200',
    color: 'text-blue-700',
    iconLabel: 'ACM CHI',
  },
  PNAS: {
    name: 'PNAS (National Academy of Sciences)',
    badge: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    color: 'text-emerald-700',
    iconLabel: 'PNAS',
  },
  'Physical Review': {
    name: 'Physical Review Letters (APS)',
    badge: 'bg-violet-100 text-violet-900 border-violet-200',
    color: 'text-violet-700',
    iconLabel: 'PRL',
  },
  Springer: {
    name: 'Springer / Palgrave',
    badge: 'bg-orange-100 text-orange-900 border-orange-200',
    color: 'text-orange-800',
    iconLabel: 'Springer',
  },
  Journal: {
    name: 'Research journal',
    badge: 'bg-slate-100 text-slate-800 border-slate-300',
    color: 'text-slate-700',
    iconLabel: 'Journal',
  },
};

export const JOURNAL_BADGES = JOURNAL_THEMES;
