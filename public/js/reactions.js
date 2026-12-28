// The reactions players throw at the table, by tab of the picker. An emoji is its own id;
// a picture has a word id and an entry in IMAGES. The server accepts the same ids
// (REACTIONS in server/match.js), and a test keeps the two lists in step.
export const REACTION_TABS = [
  { id: 'faces', icon: '😀', items: ['😂', '🤣', '😭', '🥲', '😮', '😱', '😡', '🤬', '🤔', '😏', '🙄', '😴', '🤡', '🥵', '😎', '🤯'] },
  { id: 'hands', icon: '👍', items: ['👏', '👍', '👎', '🙏', '🤌', '💪', '🫡', '👀', '🤝', '✌️'] },
  { id: 'table', icon: '🔥', items: ['🔥', '💯', '🎉', '🍀', '💀', '🐢', '⏳', '🧠', '🎯', '🏆'] },
  { id: 'memes', icon: '⭐', items: ['manguangua', 'vladimir', 'quede', 'basta', 'pegao', 'fail', 'zulay'] },
];

// El Manguangua's face: Henrique Capriles, 2022, CC0 via Wikimedia Commons.
// Vladimir's muddy ball, ¡Ya basta!, Fail and Zulay's bubble are drawn for La Mesa. A picture
// with `clip` plays /sounds/<id>.mp3 every time it's sent: Vladimir's line, or, from
// Myinstants, ¡Ya basta, Freezer!, Bob Esponja's fail sound and ¡Naweboná, Zulay!.
// A picture with a `frame` shows that still over the table while /sounds/<id>.mp3 plays:
// "Quedé" is the sound and one frame of 0.1–3.42 s of a clip posted by @nocontextve on X;
// "El que se quedó pegao" those of 21.9–24 s of "EL QUE SE QUEDO PEGAO SE QUEDO PEGAO"
// (lennonpresley on YouTube).
export const IMAGES = {
  manguangua: { src: '/img/manguangua.jpg', label: 'El Manguangua' },
  vladimir: { src: '/img/vladimir.svg', clip: true, label: '¡Naweboná, Vladimir!' },
  basta: { src: '/img/basta.svg', clip: true, label: '¡Ya basta, Freezer!' },
  fail: { src: '/img/fail.svg', clip: true, label: 'Fail' },
  zulay: { src: '/img/zulay.svg', clip: true, label: '¡Naweboná, Zulay!' },
  quede: { src: '/img/quede.jpg', frame: '/img/quede-frame.jpg', label: 'Quedé mínimo común múltiplo, verbo to be' },
  pegao: { src: '/img/pegao.jpg', frame: '/img/pegao-frame.jpg', label: 'El que se quedó pegao, se quedó pegao' },
};

export const REACTIONS = REACTION_TABS.flatMap((tab) => tab.items);

/** The Recent tab before this device has sent anything. */
export const FIRST_RECENT = ['😂', '😭', '👏', '🔥', '😡', 'manguangua'];
