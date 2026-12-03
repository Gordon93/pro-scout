import React, { useEffect } from 'react';
import { Player, currentAge, displayPosition, getGradient } from './PlayerList';

interface Row {
  label: string;
  // Text shown for a player.
  value: (p: Player) => string;
  // Numeric value used to highlight the better player; omit for rows with no "better" side.
  score?: (p: Player) => number | undefined;
}

const num = (v: unknown): number | undefined =>
  typeof v === 'number' && !Number.isNaN(v) ? v : undefined;

const show = (v: unknown) => (v == null || v === '' || v === 'null' ? '—' : String(v));

const ROWS: Row[] = [
  { label: 'Club', value: (p) => show(p.club ?? p.team) },
  { label: 'Position', value: (p) => displayPosition(p.position) },
  { label: 'Nationality', value: (p) => show(p.nationality) },
  { label: 'Age', value: (p) => show(currentAge(p)) },
  { label: 'Shirt', value: (p) => show(p.shirt_number ?? p.jerseyNumber) },
  { label: 'Appearances', value: (p) => show(p.appearances), score: (p) => num(p.appearances) },
  { label: 'Goals', value: (p) => show(p.goals), score: (p) => num(p.goals) },
  { label: 'Assists', value: (p) => show(p.assists), score: (p) => num(p.assists) },
  { label: 'Rating', value: (p) => show(p.overallRating), score: (p) => num(p.overallRating) },
];

interface Props {
  players: [Player, Player];
  onClose: () => void;
}

const PlayerHeader: React.FC<{ player: Player }> = ({ player }) => {
  const crest = player.team_crest ?? undefined;
  return (
    <div className={`bg-gradient-to-br ${getGradient(player.position)} rounded-xl p-3 flex flex-col items-center text-center`}>
      {player.image ? (
        <img src={player.image} alt={player.name} className="h-20 object-contain" />
      ) : crest ? (
        <div className="bg-white rounded-full p-2 shadow">
          <img src={crest} alt="" className="h-12 w-12 object-contain" />
        </div>
      ) : (
        <div className="text-white text-4xl">⚽</div>
      )}
      <div className="mt-2 text-white font-bold text-sm sm:text-base leading-tight">
        {player.name ?? 'Unknown'}
      </div>
    </div>
  );
};

const ComparePlayers: React.FC<Props> = ({ players, onClose }) => {
  const [a, b] = players;

  // Close with the Escape key, and stop the page behind from scrolling.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = overflow;
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-end sm:items-center justify-center"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Compare players"
        className="bg-white w-full sm:max-w-2xl max-h-[90vh] overflow-y-auto rounded-t-2xl sm:rounded-2xl shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-white flex items-center justify-between px-4 py-3 border-b">
          <h2 className="text-lg font-bold text-gray-900">Compare players</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-800 text-2xl leading-none px-2"
            aria-label="Close"
          >
            ×
          </button>
        </div>

        <div className="p-4">
          <div className="grid grid-cols-2 gap-3 mb-4">
            <PlayerHeader player={a} />
            <PlayerHeader player={b} />
          </div>

          <table className="w-full text-sm">
            <tbody>
              {ROWS.map((row) => {
                const sa = row.score?.(a);
                const sb = row.score?.(b);
                const aWins = sa != null && sb != null && sa > sb;
                const bWins = sa != null && sb != null && sb > sa;
                const cell = (wins: boolean) =>
                  `py-2 px-2 w-2/5 text-center ${wins ? 'font-bold text-green-700 bg-green-50' : 'text-gray-800'}`;
                return (
                  <tr key={row.label} className="border-b last:border-b-0">
                    <td className={cell(aWins)}>{row.value(a)}</td>
                    <td className="py-2 px-1 w-1/5 text-center text-xs uppercase tracking-wide text-gray-400">
                      {row.label}
                    </td>
                    <td className={cell(bWins)}>{row.value(b)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ComparePlayers;
