export function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function withShuffledOptions(q) {
  const tagged = q.options.map((text, idx) => ({
    text,
    isCorrect: idx === q.answer
  }));
  const mixed = shuffle(tagged);
  return {
    ...q,
    options: mixed.map((opt) => opt.text),
    answer: mixed.findIndex((opt) => opt.isCorrect)
  };
}

export function shuffleChoiceObjects(options) {
  return shuffle(options);
}
