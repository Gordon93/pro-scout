import React from 'react';

export interface Player {
  id: string | number;
  name?: string;
  position?: string;
  team?: string;
  nationality?: string;
  birth_date?: string | null;
  shirt_number?: number | null;
  team_crest?: string | null;
  club?: string;
  goals?: number;
  assists?: number;
  overallRating?: number;
  image?: string;
  jerseyNumber?: number;
  appearances?: number;
  [key: string]: unknown;
}

const POSITION_GRADIENTS: Record<string, string> = {
  Forward: 'from-orange-400 to-red-500',
  Striker: 'from-orange-400 to-red-500',
  Midfielder: 'from-blue-400 to-purple-500',
  Defender: 'from-teal-400 to-cyan-500',
  Goalkeeper: 'from-green-400 to-emerald-500',
};

export function getGradient(position?: string) {
  if (!position) return 'from-gray-400 to-gray-600';
  for (const key of Object.keys(POSITION_GRADIENTS)) {
    if (position.toLowerCase().includes(key.toLowerCase())) {
      return POSITION_GRADIENTS[key];
    }
  }
  return 'from-indigo-400 to-blue-500';
}

// Age is always worked out from birth_date, so it is never out of date. No birthdate: no age shown.
export function currentAge(player: Player): number | undefined {
  if (!player.birth_date) return undefined;
  const b = new Date(player.birth_date);
  const now = new Date();
  let age = now.getFullYear() - b.getFullYear();
  const m = now.getMonth() - b.getMonth();
  if (m < 0 || (m === 0 && now.getDate() < b.getDate())) age--;
  return age;
}

// football-data.org uses "Offence" / "Midfield" / "Defence"; show the familiar words.
const POSITION_LABELS: Record<string, string> = {
  Offence: 'Forward',
  Midfield: 'Midfielder',
  Defence: 'Defender',
};

export function displayPosition(position?: string) {
  if (!position || position === 'null') return '—';
  return POSITION_LABELS[position] ?? position;
}

interface PlayerCardProps {
  player: Player;
  index: number;
  selected: boolean;
  // True when two other players are already picked, so this one can't be added.
  compareDisabled: boolean;
  onToggleCompare: (player: Player) => void;
}

const PlayerCard: React.FC<PlayerCardProps> = ({ player, selected, compareDisabled, onToggleCompare }) => {
  const gradient = getGradient(player.position);
  // Real shirt number when known; otherwise no badge (it used to show the database row number).
  const jerseyNum = player.shirt_number ?? player.jerseyNumber ?? null;
  const position = displayPosition(player.position);
  const crest = player.team_crest ?? undefined;

  return (
    <div
      className={`bg-white rounded-xl shadow-md overflow-hidden transition ${
        selected ? 'ring-4 ring-blue-500' : ''
      }`}
    >
      {/* Card top: gradient + image */}
      <div className={`relative bg-gradient-to-br ${gradient} h-48 flex items-end justify-center`}>
        {jerseyNum != null && (
          <span className="absolute top-3 left-3 bg-white bg-opacity-90 text-gray-800 text-xs font-bold px-2 py-1 rounded-full">
            #{jerseyNum}
          </span>
        )}
        <span className="absolute top-3 right-3 bg-yellow-400 text-yellow-900 text-xs font-semibold px-2 py-1 rounded-full">
          Featured
        </span>
        {player.image ? (
          <img
            src={player.image}
            alt={player.name}
            className="h-40 object-contain object-bottom"
          />
        ) : crest ? (
          <div className="pb-6">
            <div className="bg-white rounded-full p-3 shadow-md">
              <img src={crest} alt={`${player.team ?? 'Club'} crest`} className="h-20 w-20 object-contain" loading="lazy" />
            </div>
          </div>
        ) : (
          <div className="text-white text-6xl pb-4">⚽</div>
        )}
      </div>

      {/* Card bottom: info */}
      <div className="p-4">
        <h3 className="text-lg font-bold text-gray-900 mb-3">{player.name ?? 'Unknown'}</h3>

        <div className="grid grid-cols-2 gap-y-2 text-sm text-gray-600 mb-4">
          <div className="flex items-center gap-1">
            <span>🧑</span>
            <span>{currentAge(player) != null ? `${currentAge(player)} years` : '—'}</span>
          </div>
          <div className="flex items-center gap-1">
            <span>🌍</span>
            <span>{player.nationality ?? '—'}</span>
          </div>
          <div className="flex items-center gap-1">
            {crest ? (
              <img src={crest} alt="" className="h-4 w-4 object-contain" loading="lazy" />
            ) : (
              <span>🏟️</span>
            )}
            <span>{player.club ?? player.team ?? '—'}</span>
          </div>
          <div className="flex items-center gap-1">
            <span>👟</span>
            <span>{position}</span>
          </div>
        </div>

        {/* Stats bars */}
        {player.goals != null && player.assists != null && player.overallRating != null && (
          <div className="space-y-1 mb-4">
            <StatBar label="Goals" value={player.goals} max={50} color="bg-red-400" />
            <StatBar label="Assists" value={player.assists} max={50} color="bg-blue-400" />
            <StatBar label="Rating" value={player.overallRating} max={100} color="bg-green-400" />
          </div>
        )}

        <button
          type="button"
          onClick={() => onToggleCompare(player)}
          disabled={!selected && compareDisabled}
          aria-pressed={selected}
          className={`w-full rounded-lg py-2 text-sm font-semibold border transition ${
            selected
              ? 'bg-blue-600 border-blue-600 text-white'
              : compareDisabled
              ? 'bg-gray-50 border-gray-200 text-gray-400 cursor-not-allowed'
              : 'bg-white border-blue-500 text-blue-600 hover:bg-blue-50'
          }`}
        >
          {selected ? '✓ Selected to compare' : '⇄ Compare'}
        </button>
      </div>
    </div>
  );
};

interface StatBarProps {
  label: string;
  value: number;
  max: number;
  color: string;
}

const StatBar: React.FC<StatBarProps> = ({ label, value, max, color }) => (
  <div className="flex items-center gap-2 text-xs text-gray-500">
    <span className="w-10">{label}</span>
    <div className="flex-1 bg-gray-100 rounded-full h-1.5">
      <div
        className={`${color} h-1.5 rounded-full`}
        style={{ width: `${Math.min((value / max) * 100, 100)}%` }}
      />
    </div>
    <span className="w-4 text-right">{value}</span>
  </div>
);

interface Props {
  players: Player[];
  selectedIds: Array<Player['id']>;
  onToggleCompare: (player: Player) => void;
}

const PlayerList: React.FC<Props> = ({ players, selectedIds, onToggleCompare }) => {
  if (!players || players.length === 0) {
    return <p className="text-gray-600">No players to display.</p>;
  }

  const full = selectedIds.length >= 2;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {players.map((player, index) => (
        <PlayerCard
          key={player.id ?? index}
          player={player}
          index={index}
          selected={selectedIds.includes(player.id)}
          compareDisabled={full}
          onToggleCompare={onToggleCompare}
        />
      ))}
    </div>
  );
};

export default PlayerList;
