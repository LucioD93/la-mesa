// The reactions players throw at the table, by tab of the picker. An emoji is its own id;
// a picture has a word id and an entry in IMAGES. The server accepts the same ids
// (REACTIONS in server/match.js), and a test keeps the two lists in step.
export const REACTION_TABS = [
  { id: 'faces', icon: '😀', items: ['😂', '🤣', '😭', '🥲', '😮', '😱', '😡', '🤬', '🤔', '😏', '🙄', '😴', '🤡', '🥵', '😎', '🤯'] },
  { id: 'hands', icon: '👍', items: ['👏', '👍', '👎', '🙏', '🤌', '💪', '🫡', '👀', '🤝', '✌️'] },
  { id: 'table', icon: '🔥', items: ['🔥', '💯', '🎉', '🍀', '💀', '🐢', '⏳', '🧠', '🎯', '🏆'] },
  { id: 'memes', icon: '⭐', items: ['manguangua', 'vladimir', 'quede', 'basta'] },
];

// El Manguangua's face: Henrique Capriles, 2022, CC0 via Wikimedia Commons.
// Vladimir's muddy ball and ¡Ya basta! are drawn for La Mesa. A picture with `clip` plays
// /sounds/<id>.mp3 every time it's sent: Vladimir's line, or ¡Ya basta, Freezer! (from Myinstants).
// A picture with a `video` plays it over the table, with /sounds/<id>.mp3 as its sound:
// "Quedé" is the first 3.5 s of a clip posted by @nocontextve on X.
export const IMAGES = {
  manguangua: { src: '/img/manguangua.jpg', label: 'El Manguangua' },
  vladimir: { src: '/img/vladimir.svg', clip: true, label: '¡Naweboná, Vladimir!' },
  basta: { src: '/img/basta.svg', clip: true, label: '¡Ya basta, Freezer!' },
  quede: { src: '/img/quede.jpg', video: '/video/quede.mp4', label: 'Quedé mínimo común múltiplo, verbo to be' },
};

export const REACTIONS = REACTION_TABS.flatMap((tab) => tab.items);

/** The Recent tab before this device has sent anything. */
export const FIRST_RECENT = ['😂', '😭', '👏', '🔥', '😡', 'manguangua'];
