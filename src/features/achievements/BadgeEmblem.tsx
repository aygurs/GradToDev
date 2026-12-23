import {
  BookOpen,
  LibraryBig,
  CircleCheck,
  Star,
  RefreshCw,
  GraduationCap,
  Compass,
  CalendarCheck,
  Trophy,
  Award,
  type LucideIcon,
} from 'lucide-react';

// Solid, pastel circular badge artwork using the library's line icon style.
const designs: Record<string, { icon: LucideIcon; colour: string }> = {
  'first-chapter': { icon: BookOpen, colour: 'mint' },
  bookworm: { icon: LibraryBig, colour: 'lavender' },
  'quiz-champion': { icon: CircleCheck, colour: 'blue' },
  'perfect-score': { icon: Star, colour: 'gold' },
  'dedicated-learner': { icon: RefreshCw, colour: 'peach' },
  'subject-specialist': { icon: GraduationCap, colour: 'indigo' },
  'curious-mind': { icon: Compass, colour: 'sage' },
  consistency: { icon: CalendarCheck, colour: 'sand' },
  'gradtodev-scholar': { icon: Trophy, colour: 'gold' },
};

export function BadgeEmblem({ id, small = false }: { id: string; small?: boolean }) {
  const { icon: Icon, colour } = designs[id] ?? { icon: Award, colour: 'mint' };
  return (
    <span
      className={`achievement-emblem ${small ? 'achievement-emblem-small' : ''}`}
      data-badge-colour={colour}
      aria-hidden="true"
    >
      <Icon />
    </span>
  );
}
