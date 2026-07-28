export const WORD_BANK = [
  'the', 'be', 'to', 'of', 'and', 'a', 'in', 'that', 'have', 'i',
  'it', 'for', 'not', 'on', 'with', 'he', 'as', 'you', 'do', 'at',
  'this', 'but', 'his', 'by', 'from', 'they', 'we', 'say', 'her', 'she',
  'or', 'an', 'will', 'my', 'one', 'all', 'would', 'there', 'their', 'what',
  'so', 'up', 'out', 'if', 'about', 'who', 'get', 'which', 'go', 'me',
  'when', 'make', 'can', 'like', 'time', 'no', 'just', 'him', 'know', 'take',
  'people', 'into', 'year', 'your', 'good', 'some', 'could', 'them', 'see', 'other',
  'than', 'then', 'now', 'look', 'only', 'come', 'its', 'over', 'think', 'also',
  'back', 'after', 'use', 'two', 'how', 'our', 'work', 'first', 'well', 'way',
  'even', 'new', 'want', 'because', 'any', 'these', 'give', 'day', 'most', 'us',
  'great', 'between', 'need', 'mean', 'keep', 'let', 'begin', 'seem', 'help', 'talk',
  'turn', 'start', 'might', 'show', 'hear', 'play', 'run', 'move', 'live', 'believe',
  'bring', 'happen', 'write', 'sit', 'stand', 'lose', 'pay', 'meet', 'include', 'continue',
  'set', 'learn', 'change', 'lead', 'understand', 'watch', 'follow', 'stop', 'create', 'speak',
  'read', 'allow', 'add', 'spend', 'grow', 'open', 'walk', 'win', 'teach', 'offer',
  'remember', 'love', 'consider', 'appear', 'buy', 'wait', 'serve', 'die', 'send', 'expect',
  'build', 'stay', 'fall', 'cut', 'reach', 'kill', 'raise', 'remain', 'produce', 'less',
  'end', 'put', 'something', 'hand', 'city', 'man', 'woman', 'child', 'world', 'country',
  'place', 'life', 'story', 'group', 'home', 'house', 'money', 'room', 'right', 'school',
  'friend', 'case', 'week', 'company', 'system', 'program', 'question', 'government', 'number', 'night',
  'point', 'market', 'water', 'family', 'history', 'party', 'result', 'change', 'morning', 'reason',
  'research', 'girl', 'guy', 'moment', 'air', 'teacher', 'force', 'education', 'nature', 'south',
  'north', 'front', 'line', 'area', 'order', 'love', 'power', 'town', 'book', 'food',
  'game', 'member', 'example', 'message', 'note', 'letter', 'color', 'light', 'head', 'door',
  'bed', 'wall', 'table', 'ground', 'level', 'side', 'street', 'top', 'bit', 'sea',
  'space', 'rule', 'class', 'figure', 'minute', 'plant', 'plan', 'job', 'term', 'test',
  'check', 'price', 'black', 'white', 'red', 'green', 'blue', 'yellow', 'small', 'large',
  'big', 'high', 'long', 'old', 'young', 'short', 'low', 'close', 'far', 'deep',
  'free', 'full', 'sure', 'strong', 'real', 'happy', 'ready', 'fine', 'true', 'simple',
  'hard', 'soft', 'fast', 'easy', 'clear', 'best', 'early', 'left', 'right', 'hot',
  'cold', 'warm', 'dark', 'bright', 'poor', 'rich', 'heavy', 'safe', 'wrong', 'able',
  'away', 'always', 'today', 'often', 'ever', 'once', 'soon', 'together', 'already', 'never',
  'quite', 'again', 'enough', 'almost', 'maybe', 'please', 'yes', 'sure', 'really', 'well',
  'fact', 'hand', 'part', 'place', 'thing', 'whole', 'kind', 'sort', 'move', 'life',
  'hand', 'part', 'case', 'week', 'same', 'much', 'every', 'own', 'last', 'long',
  'down', 'still', 'around', 'here', 'there', 'please', 'sorry', 'hello', 'world', 'home',
  'name', 'next', 'last', 'make', 'take', 'come', 'see', 'look', 'help', 'work',
]

export function generateWords(count: number): string[] {
  const words: string[] = []
  for (let i = 0; i < count; i++) {
    words.push(WORD_BANK[Math.floor(Math.random() * WORD_BANK.length)])
  }
  return words
}
