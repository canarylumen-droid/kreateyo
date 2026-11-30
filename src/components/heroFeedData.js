import mayaPhoto from '../assets/avatars/maya.jpg'
import danielPhoto from '../assets/avatars/daniel.jpg'
import priyaPhoto from '../assets/avatars/priya.jpg'
import tomPhoto from '../assets/avatars/tom.jpg'

const ROWS = [
  {
    initials: 'MR',
    photo: mayaPhoto,
    name: 'Maya R. · VP Ops',
    snippet: '“Let’s revisit next quarter…”',
    age: '214d silent',
    status: 'RE-ENGAGED',
    tone: 'emerald',
    value: '$18.4K',
  },
  {
    initials: 'DK',
    photo: danielPhoto,
    name: 'Daniel K. · CTO',
    snippet: '“Send over pricing again…”',
    age: '96d silent',
    status: 'REPLIED',
    tone: 'cyan',
    value: '$42.0K',
  },
  {
    initials: 'PS',
    photo: priyaPhoto,
    name: 'Priya S. · Founder',
    snippet: '“We went with another vendor.”',
    age: '331d silent',
    status: 'MEETING SET',
    tone: 'violet',
    value: '$9.8K',
  },
  {
    initials: 'TA',
    photo: tomPhoto,
    name: 'Tom A. · RevOps',
    snippet: '“No budget this year.”',
    age: '142d silent',
    status: 'SCANNING',
    tone: 'muted',
    value: '—',
  },
]

const TONES = {
  emerald: 'border-emerald-500/25 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
  cyan: 'border-cyan-500/25 bg-cyan-500/10 text-cyan-700 dark:text-cyan-400',
  violet: 'border-accent/30 bg-accent/10 text-accent',
  muted: 'border-line bg-transparent text-muted',
}

export default ROWS
