export const layers = [
  { name: 'Presentation', skills: ['React', 'HTML5', 'CSS3', 'Three.js'], color: '#69d8ff' },
  { name: 'Application', skills: ['JavaScript', 'Node.js', 'Express.js'], color: '#6aa5ff' },
  { name: 'Database', skills: ['MongoDB'], color: '#9389ff' },
  { name: 'Infrastructure', skills: ['Cloud', 'Deployment'], color: '#be89ff' },
];

// Coordinates are lateral and depth offsets on the circuit board.
export const modules = [
  { name: 'REST API', icon: 'api', layer: 1, at: [-3.55, -2.5] },
  { name: 'Authentication', icon: 'lock', layer: 1, at: [-3.55, 0.05] },
  { name: 'Notifications', icon: 'bell', layer: 1, at: [-3.4, 2.65] },
  { name: 'Real-time', icon: 'signal', layer: 1, at: [3.55, -2.5] },
  { name: 'C / Java', icon: 'code', layer: 1, at: [3.55, 0.05] },
  { name: 'Cloud', icon: 'cloud', layer: 3, at: [3.4, 2.65] },
  { name: 'MongoDB', icon: 'storage', layer: 2, at: [-.98, 2.97] },
];

export const supportingSkills = ['C', 'Java', 'Socket.IO', 'Tailwind CSS', 'Framer Motion', 'Git', 'GitHub'];

const assets = import.meta.glob('../../assets/technology/*.svg', { eager: true, import: 'default' });
const logoNames = { HTML5: 'html5', CSS3: 'css3', 'Three.js': 'threejs', 'Node.js': 'nodejs', 'Express.js': 'express', 'Tailwind CSS': 'tailwindcss', 'Framer Motion': 'framermotion', 'Socket.IO': 'socketio' };
export function logoFor(skill) {
  return assets[`../../assets/technology/${logoNames[skill] || skill.toLowerCase()}.svg`];
}

export function phase(value, start, end) {
  const t = Math.max(0, Math.min(1, (value - start) / (end - start)));
  return t * t * (3 - 2 * t);
}
