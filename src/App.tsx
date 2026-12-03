import { useCallback, useEffect, useState } from 'react';
import supabase from './integrations/supabase/client';
import PlayerList, { Player } from './components/PlayerList';
import ComparePlayers from './components/ComparePlayers';

const POSITIONS = ['All Positions', 'Forward', 'Midfielder', 'Defender', 'Goalkeeper'];

// The database stores positions as codes (ST, CB, GK...) or words (Offence, Midfield...).
// Map each one to a filter group.
const POSITION_GROUPS: Record<string, string> = {
  ST: 'Forward', FW: 'Forward', CF: 'Forward', LW: 'Forward', RW: 'Forward', OFFENCE: 'Forward', FORWARD: 'Forward',
  'CENTRE-FORWARD': 'Forward', 'LEFT WINGER': 'Forward', 'RIGHT WINGER': 'Forward',
  CM: 'Midfielder', CDM: 'Midfielder', CAM: 'Midfielder', LM: 'Midfielder', RM: 'Midfielder', MIDFIELD: 'Midfielder', MIDFIELDER: 'Midfielder',
  'CENTRAL MIDFIELD': 'Midfielder', 'DEFENSIVE MIDFIELD': 'Midfielder', 'ATTACKING MIDFIELD': 'Midfielder',
  'LEFT MIDFIELD': 'Midfielder', 'RIGHT MIDFIELD': 'Midfielder',
  CB: 'Defender', LB: 'Defender', RB: 'Defender', LWB: 'Defender', RWB: 'Defender', DEFENCE: 'Defender', DEFENDER: 'Defender',
  'CENTRE-BACK': 'Defender', 'LEFT-BACK': 'Defender', 'RIGHT-BACK': 'Defender',
  GK: 'Goalkeeper', GOALKEEPER: 'Goalkeeper',
};

function positionGroup(position?: string) {
  return position ? POSITION_GROUPS[position.trim().toUpperCase()] : undefined;
}

function App() {
  const [players, setPlayers] = useState<Player[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [positionFilter, setPositionFilter] = useState('All Positions');
  // Up to two players picked for side-by-side comparison. Kept by id, so they stay picked
  // even when the search or position filter hides their cards.
  const [compareIds, setCompareIds] = useState<Array<Player['id']>>([]);
  const [showCompare, setShowCompare] = useState(false);

  useEffect(() => {
    // Load every player. Supabase returns at most 1000 rows per request, so fetch in pages.
    async function fetchPlayers() {
      const PAGE_SIZE = 1000;
      const all: Player[] = [];
      for (let from = 0; ; from += PAGE_SIZE) {
        const { data, error } = await supabase
          .from('Players')
          .select('*')
          .order('id')
          .range(from, from + PAGE_SIZE - 1);

        if (error) {
          setError(error.message);
          break;
        }
        all.push(...((data || []) as Player[]));
        if (!data || data.length < PAGE_SIZE) break;
      }
      setPlayers(all);
      setLoading(false);
    }

    fetchPlayers();
  }, []);

  const toggleCompare = useCallback((player: Player) => {
    setCompareIds((ids) =>
      ids.includes(player.id)
        ? ids.filter((id) => id !== player.id)
        : ids.length < 2
        ? [...ids, player.id]
        : ids
    );
  }, []);

  const clearCompare = useCallback(() => {
    setCompareIds([]);
    setShowCompare(false);
  }, []);

  const closeCompare = useCallback(() => setShowCompare(false), []);

  const comparePlayers = compareIds
    .map((id) => players.find((p) => p.id === id))
    .filter((p): p is Player => p != null);

  const filteredPlayers = players.filter((p) => {
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      !q ||
      p.name?.toLowerCase().includes(q) ||
      (p.team as string | undefined)?.toLowerCase().includes(q) ||
      p.nationality?.toLowerCase().includes(q);
    const matchesPosition =
      positionFilter === 'All Positions' || positionGroup(p.position) === positionFilter;
    return matchesSearch && matchesPosition;
  });

  return (
    <div className={`min-h-screen bg-gray-100 ${comparePlayers.length > 0 ? 'pb-28' : ''}`}>
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto py-6 px-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                ⚽ Soccer Players Database
              </h1>
              <p className="text-gray-500 mt-1">
                Explore stats and information about top soccer players
              </p>
            </div>
          </div>
          <div className="mt-4 flex gap-3">
            <input
              type="text"
              placeholder="Search by name, team, or nationality..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <select
              value={positionFilter}
              onChange={(e) => setPositionFilter(e.target.value)}
              className="border border-gray-300 rounded-lg px-4 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {POSITIONS.map((pos) => (
                <option key={pos} value={pos}>
                  {pos}
                </option>
              ))}
            </select>
          </div>
          <p className="text-gray-400 text-xs mt-2">
            Tip: tap “Compare” on any two players to see them side by side.
          </p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto py-6 px-4">
        {loading && <p className="text-gray-600">Loading players...</p>}
        {error && <p className="text-red-600">Error: {error}</p>}
        {!loading && !error && (
          <PlayerList
            players={filteredPlayers}
            selectedIds={compareIds}
            onToggleCompare={toggleCompare}
          />
        )}
      </main>

      {/* Compare bar: appears once a player is picked */}
      {comparePlayers.length > 0 && (
        <div className="fixed bottom-0 inset-x-0 z-40 bg-white border-t shadow-lg">
          <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-3">
            <div className="flex-1 min-w-0 text-sm">
              <div className="font-semibold text-gray-900 truncate">
                {comparePlayers.map((p) => p.name ?? 'Unknown').join(' vs ')}
              </div>
              <div className="text-gray-500 text-xs">
                {comparePlayers.length === 1 ? 'Pick one more player to compare' : 'Ready to compare'}
              </div>
            </div>
            <button
              onClick={clearCompare}
              className="text-sm text-gray-600 px-3 py-2 rounded-lg hover:bg-gray-100"
            >
              Clear
            </button>
            <button
              onClick={() => setShowCompare(true)}
              disabled={comparePlayers.length < 2}
              className="text-sm font-semibold px-4 py-2 rounded-lg bg-blue-600 text-white disabled:bg-gray-300 disabled:text-gray-500"
            >
              Compare
            </button>
          </div>
        </div>
      )}

      {showCompare && comparePlayers.length === 2 && (
        <ComparePlayers players={[comparePlayers[0], comparePlayers[1]]} onClose={closeCompare} />
      )}
    </div>
  );
}

export default App;
