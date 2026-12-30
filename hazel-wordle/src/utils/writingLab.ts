export interface RephraseResult {
  options: {
    style: string;
    sentence: string;
    keyChange: string;
  }[];
  masteryTip: string;
}

function trimSentence(text: string): string {
  return text.trim().replace(/\s+/g, ' ').replace(/[.!?]+$/, '');
}

function withWord(sentence: string, word: string): string {
  if (!word) return sentence;
  const upper = word.toUpperCase();
  if (sentence.toUpperCase().includes(upper)) return sentence;
  return `${sentence}, with direct relevance to ${upper} in the literature.`;
}

export function rephraseToAcademic(userText: string, word = ''): RephraseResult {
  const base = trimSentence(userText);
  const lower = base.charAt(0).toLowerCase() + base.slice(1);

  return {
    options: [
      {
        style: 'Empirical & Quantitative',
        sentence: withWord(
          `These observations suggest that ${lower}, though further controlled replication is warranted.`,
          word
        ),
        keyChange:
          'Replaces absolute claims with calibrated language ("suggest", "warranted") suitable for empirical reporting.',
      },
      {
        style: 'Methodological Precision',
        sentence: withWord(
          `Under the present experimental conditions, the data indicate that ${lower}.`,
          word
        ),
        keyChange:
          'Anchors the statement in method and conditions rather than informal generalization.',
      },
      {
        style: 'Theoretical Synthesis',
        sentence: withWord(
          `Taken together, the findings are consistent with the hypothesis that ${lower}.`,
          word
        ),
        keyChange:
          'Frames the result as evidence aligned with a broader scientific hypothesis.',
      },
    ],
    masteryTip:
      'Strong academic prose hedges certainty, names the evidence base, and avoids conversational shortcuts like "lots of" or "didn\'t".',
  };
}
