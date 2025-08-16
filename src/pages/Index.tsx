import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  Filter,
  MapPin,
  Calendar,
  TrendingUp,
  Star,
  Database,
  Users,
  Shield,
  Heart,
  Trash2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import PlayerCard from "@/components/PlayerCard";
import SupabasePlayerCard from "@/components/SupabasePlayerCard";
import StatsCard from "@/components/StatsCard";
import { playerData } from "@/data/playerData";
import { useSupabasePlayers } from "@/hooks/useSupabasePlayers";
import { useLocalWatchlist } from "@/hooks/useLocalWatchlist";
import PlayerProfileModal from "@/components/PlayerProfileModal";

const Index = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPosition, setSelectedPosition] = useState("all");
  const [selectedLeague, setSelectedLeague] = useState("all");
  const [ageRange, setAgeRange] = useState("all");
  const [marketValueRange, setMarketValueRange] = useState("all");

  const { data: supabasePlayers, isLoading, error } = useSupabasePlayers();
  const {
    watchlist,
    addToWatchlist,
    removeFromWatchlist,
    isInWatchlist,
    clearWatchlist,
  } = useLocalWatchlist();
  const [activeTab, setActiveTab] = useState("all");
  const [selectedPlayer, setSelectedPlayer] = useState<any>(null);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);

  const handleViewProfile = (player: any) => {
    setSelectedPlayer(player);
    setIsProfileModalOpen(true);
  };

  const handleCloseProfile = () => {
    setIsProfileModalOpen(false);
    setSelectedPlayer(null);
  };

  const filteredMockPlayers = useMemo(() => {
    return playerData.filter((player) => {
      const matchesSearch =
        player.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        player.club.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesPosition =
        selectedPosition === "all" || player.position === selectedPosition;
      const matchesLeague =
        selectedLeague === "all" || player.league === selectedLeague;
      const matchesAge =
        ageRange === "all" ||
        (ageRange === "young" && player.age <= 23) ||
        (ageRange === "prime" && player.age > 23 && player.age <= 28) ||
        (ageRange === "experienced" && player.age > 28);

      return matchesSearch && matchesPosition && matchesLeague && matchesAge;
    });
  }, [searchQuery, selectedPosition, selectedLeague, ageRange]);

  const filteredSupabasePlayers = useMemo(() => {
    if (!supabasePlayers) return [];

    return supabasePlayers.filter((player) => {
      const matchesSearch =
        player.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        false ||
        player.team?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        false ||
        player.club?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        false;
      const matchesPosition =
        selectedPosition === "all" || player.position === selectedPosition;
      const matchesLeague =
        selectedLeague === "all" || player.league === selectedLeague;
      const matchesAge =
        ageRange === "all" ||
        (ageRange === "young" && player.age && player.age <= 23) ||
        (ageRange === "prime" &&
          player.age &&
          player.age > 23 &&
          player.age <= 28) ||
        (ageRange === "experienced" && player.age && player.age > 28);

      // Market value filtering
      const matchesMarketValue = (() => {
        if (marketValueRange === "all") return true;

        const marketValue = player.market_value;
        if (!marketValue) return false;

        // Extract numeric value from market value string (e.g., "€120M" -> 120)
        const numericValue = parseInt(marketValue.replace(/[^0-9]/g, ""));
        if (isNaN(numericValue)) return false;

        switch (marketValueRange) {
          case "budget":
            return numericValue <= 20; // €20M and below
          case "mid":
            return numericValue > 20 && numericValue <= 50; // €21M - €50M
          case "premium":
            return numericValue > 50 && numericValue <= 100; // €51M - €100M
          case "elite":
            return numericValue > 100; // €100M+
          default:
            return true;
        }
      })();

      return (
        matchesSearch &&
        matchesPosition &&
        matchesLeague &&
        matchesAge &&
        matchesMarketValue
      );
    });
  }, [
    supabasePlayers,
    searchQuery,
    selectedPosition,
    selectedLeague,
    ageRange,
    marketValueRange,
  ]);

  const totalPlayers = playerData.length + (supabasePlayers?.length || 0);
  const averageRating = (
    playerData.reduce((sum, player) => sum + player.overallRating, 0) /
    playerData.length
  ).toFixed(1);
  const topLeagues = [...new Set(playerData.map((p) => p.league))].length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-green-600 rounded-full flex items-center justify-center">
                <Star className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">ScoutPro</h1>
                <p className="text-sm text-gray-500">
                  Professional Soccer Scouting Platform
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="outline" onClick={() => navigate("/signin")}>
                Sign In
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <StatsCard
            title="Total Players"
            value={totalPlayers.toString()}
            icon={<Star className="w-5 h-5" />}
            trend="+12% this month"
          />
          <StatsCard
            title="Average Rating"
            value={averageRating}
            icon={<TrendingUp className="w-5 h-5" />}
            trend="Top tier talent"
          />
          <StatsCard
            title="Leagues Covered"
            value={topLeagues.toString()}
            icon={<MapPin className="w-5 h-5" />}
            trend="Global coverage"
          />
          <StatsCard
            title="My Watchlist"
            value={watchlist.length.toString()}
            icon={<Heart className="w-5 h-5" />}
            trend="Track your favorites"
          />
        </div>

        {/* Search and Filters */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Search className="w-5 h-5" />
              <span>Player Search & Filters</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Search players or clubs..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>

              <Select
                value={selectedPosition}
                onValueChange={setSelectedPosition}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Position" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Positions</SelectItem>
                  <SelectItem value="GK">Goalkeeper</SelectItem>
                  <SelectItem value="CB">Center Back</SelectItem>
                  <SelectItem value="LB">Left Back</SelectItem>
                  <SelectItem value="RB">Right Back</SelectItem>
                  <SelectItem value="CDM">Defensive Mid</SelectItem>
                  <SelectItem value="CM">Central Mid</SelectItem>
                  <SelectItem value="CAM">Attacking Mid</SelectItem>
                  <SelectItem value="LW">Left Wing</SelectItem>
                  <SelectItem value="RW">Right Wing</SelectItem>
                  <SelectItem value="ST">Striker</SelectItem>
                </SelectContent>
              </Select>

              <Select value={selectedLeague} onValueChange={setSelectedLeague}>
                <SelectTrigger>
                  <SelectValue placeholder="League" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Leagues</SelectItem>
                  <SelectItem value="Premier League">Premier League</SelectItem>
                  <SelectItem value="La Liga">La Liga</SelectItem>
                  <SelectItem value="Bundesliga">Bundesliga</SelectItem>
                  <SelectItem value="Serie A">Serie A</SelectItem>
                  <SelectItem value="Ligue 1">Ligue 1</SelectItem>
                </SelectContent>
              </Select>

              <Select value={ageRange} onValueChange={setAgeRange}>
                <SelectTrigger>
                  <SelectValue placeholder="Age Range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Ages</SelectItem>
                  <SelectItem value="young">Young (≤23)</SelectItem>
                  <SelectItem value="prime">Prime (24-28)</SelectItem>
                  <SelectItem value="experienced">Experienced (29+)</SelectItem>
                </SelectContent>
              </Select>

              <Select
                value={marketValueRange}
                onValueChange={setMarketValueRange}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Market Value" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Values</SelectItem>
                  <SelectItem value="budget">Budget (≤€20M)</SelectItem>
                  <SelectItem value="mid">Mid-Range (€21M-€50M)</SelectItem>
                  <SelectItem value="premium">Premium (€51M-€100M)</SelectItem>
                  <SelectItem value="elite">Elite (€100M+)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Tabbed Player Views */}
        <Tabs defaultValue="all" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-6">
            <TabsTrigger value="all" className="flex items-center space-x-2">
              <Users className="w-4 h-4" />
              <span>
                All Players (
                {filteredMockPlayers.length + filteredSupabasePlayers.length})
              </span>
            </TabsTrigger>
            <TabsTrigger
              value="watchlist"
              className="flex items-center space-x-2"
            >
              <Heart className="w-4 h-4" />
              <span>My Watchlist ({watchlist.length})</span>
            </TabsTrigger>
            <TabsTrigger
              value="database"
              className="flex items-center space-x-2"
            >
              <Database className="w-4 h-4" />
              <span>Database Players ({filteredSupabasePlayers.length})</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="all">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900">
                All Players (
                {filteredMockPlayers.length + filteredSupabasePlayers.length}{" "}
                players)
              </h2>
              <div className="flex items-center space-x-2">
                <Filter className="w-4 h-4 text-gray-500" />
                <span className="text-sm text-gray-500">
                  Showing filtered results
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredMockPlayers.map((player) => (
                <PlayerCard
                  key={player.id}
                  player={player}
                  isInWatchlist={isInWatchlist(player.id)}
                  onToggleWatchlist={() => {
                    if (isInWatchlist(player.id)) {
                      removeFromWatchlist(player.id);
                    } else {
                      addToWatchlist({
                        id: player.id,
                        name: player.name,
                        age: player.age,
                        position: player.position,
                        team: player.club,
                        nationality: player.nationality,
                        market_value: player.marketValue,
                      });
                    }
                  }}
                  onViewProfile={() => handleViewProfile(player)}
                />
              ))}
              {filteredSupabasePlayers.map((player) => (
                <SupabasePlayerCard
                  key={player.id}
                  player={player}
                  isInWatchlist={isInWatchlist(player.id)}
                  onToggleWatchlist={() => {
                    if (isInWatchlist(player.id)) {
                      removeFromWatchlist(player.id);
                    } else {
                      addToWatchlist({
                        id: player.id,
                        name: player.name,
                        age: player.age,
                        position: player.position,
                        team: player.team,
                        nationality: player.nationality,
                        market_value: player.market_value,
                      });
                    }
                  }}
                  onViewProfile={() => handleViewProfile(player)}
                />
              ))}
            </div>

            {filteredMockPlayers.length === 0 &&
              filteredSupabasePlayers.length === 0 && (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Search className="w-8 h-8 text-gray-400" />
                  </div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    No players found
                  </h3>
                  <p className="text-gray-500">
                    Try adjusting your search criteria or filters
                  </p>
                </div>
              )}
          </TabsContent>

          <TabsContent value="watchlist">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900">
                My Watchlist ({watchlist.length} players)
              </h2>
              <div className="flex items-center space-x-2">
                <Heart className="w-4 h-4 text-pink-500" />
                <span className="text-sm text-gray-500">
                  Your saved players
                </span>
                {watchlist.length > 0 && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      if (confirm("Clear your entire watchlist?")) {
                        clearWatchlist();
                      }
                    }}
                    className="border-red-200 text-red-700 hover:bg-red-50"
                  >
                    <Trash2 className="w-3 h-3 mr-1" />
                    Clear All
                  </Button>
                )}
              </div>
            </div>

            {watchlist.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {watchlist.map((item) => (
                  <Card
                    key={item.id}
                    className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-white border-l-4 border-l-pink-500"
                  >
                    <CardContent className="p-6">
                      {/* Header with Watchlist Icon */}
                      <div className="flex items-center justify-between mb-4">
                        <Badge
                          variant="outline"
                          className="bg-pink-50 text-pink-700 border-pink-200"
                        >
                          <Heart className="w-3 h-3 mr-1" />
                          Watching
                        </Badge>
                        <div className="text-xs text-gray-500">
                          ID: {item.id}
                        </div>
                      </div>

                      {/* Player Image and Basic Info */}
                      <div className="flex items-start space-x-4 mb-4">
                        <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-red-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                          {item.name
                            ? item.name
                                .split(" ")
                                .map((n) => n[0])
                                .join("")
                                .toUpperCase()
                            : "??"}
                        </div>
                        <div className="flex-1">
                          <h3 className="font-bold text-lg text-gray-900 group-hover:text-pink-600 transition-colors">
                            {item.name || "Unknown Player"}
                          </h3>
                          <div className="flex items-center space-x-2 text-sm text-gray-500 mb-2">
                            <span>
                              {item.age ? `${item.age} years` : "Age unknown"}
                            </span>
                            {item.nationality && (
                              <>
                                <span>•</span>
                                <span>{item.nationality}</span>
                              </>
                            )}
                          </div>
                          <div className="flex items-center space-x-2 text-sm text-gray-500">
                            <span>{item.team || "No team"}</span>
                          </div>
                        </div>
                      </div>

                      {/* Position and Market Value */}
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-2">
                          <Badge variant="outline" className="text-xs">
                            {item.position || "N/A"}
                          </Badge>
                          {item.market_value && (
                            <Badge variant="secondary" className="text-xs">
                              {item.market_value}
                            </Badge>
                          )}
                        </div>
                      </div>

                      {/* Action Button */}
                      <Button
                        variant="outline"
                        className="w-full border-red-200 text-red-700 hover:bg-red-50"
                        onClick={() => removeFromWatchlist(item.id)}
                      >
                        <Trash2 className="w-4 h-4 mr-2" />
                        Remove from Watchlist
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  Your watchlist is empty
                </h3>
                <p className="text-gray-500 mb-6">
                  Start adding players to your watchlist by clicking the heart
                  icon on any player card
                </p>
                <Button
                  onClick={() => setActiveTab("all")}
                  className="bg-gradient-to-r from-pink-600 to-red-600 hover:from-pink-700 hover:to-red-700"
                >
                  Browse Players
                </Button>
              </div>
            )}
          </TabsContent>

          <TabsContent value="database">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900">
                Supabase Player Database ({filteredSupabasePlayers.length}{" "}
                players)
              </h2>
              <div className="flex items-center space-x-2">
                <Database className="w-4 h-4 text-blue-500" />
                <span className="text-sm text-gray-500">
                  Live from database
                </span>
              </div>
            </div>

            {isLoading && (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
                  <Database className="w-8 h-8 text-blue-500" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  Loading players...
                </h3>
                <p className="text-gray-500">Fetching data from Supabase</p>
              </div>
            )}

            {error && (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Database className="w-8 h-8 text-red-500" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  Error loading players
                </h3>
                <p className="text-gray-500">
                  Failed to fetch data from database
                </p>
              </div>
            )}

            {!isLoading && !error && (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {filteredSupabasePlayers.map((player) => (
                    <SupabasePlayerCard
                      key={player.id}
                      player={player}
                      isInWatchlist={isInWatchlist(player.id)}
                      onToggleWatchlist={() => {
                        if (isInWatchlist(player.id)) {
                          removeFromWatchlist(player.id);
                        } else {
                          addToWatchlist({
                            id: player.id,
                            name: player.name,
                            age: player.age,
                            position: player.position,
                            team: player.team,
                            nationality: player.nationality,
                            market_value: player.market_value,
                          });
                        }
                      }}
                      onViewProfile={() => handleViewProfile(player)}
                    />
                  ))}
                </div>

                {filteredSupabasePlayers.length === 0 &&
                  supabasePlayers &&
                  supabasePlayers.length > 0 && (
                    <div className="text-center py-12">
                      <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Search className="w-8 h-8 text-gray-400" />
                      </div>
                      <h3 className="text-lg font-medium text-gray-900 mb-2">
                        No players found
                      </h3>
                      <p className="text-gray-500">
                        Try adjusting your search criteria or filters
                      </p>
                    </div>
                  )}

                {filteredSupabasePlayers.length === 0 &&
                  (!supabasePlayers || supabasePlayers.length === 0) && (
                    <div className="text-center py-12">
                      <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Database className="w-8 h-8 text-gray-400" />
                      </div>
                      <h3 className="text-lg font-medium text-gray-900 mb-2">
                        No players in database
                      </h3>
                      <p className="text-gray-500">
                        Add some players to your Supabase database to see them
                        here
                      </p>
                    </div>
                  )}
              </>
            )}
          </TabsContent>
        </Tabs>
      </div>

      {/* Player Profile Modal */}
      <PlayerProfileModal
        player={selectedPlayer}
        isOpen={isProfileModalOpen}
        onClose={handleCloseProfile}
      />
    </div>
  );
};

export default Index;
