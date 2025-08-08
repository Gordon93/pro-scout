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

const Index = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPosition, setSelectedPosition] = useState("all");
  const [selectedLeague, setSelectedLeague] = useState("all");
  const [ageRange, setAgeRange] = useState("all");
  const [marketValueRange, setMarketValueRange] = useState("all");

  const { data: supabasePlayers, isLoading, error } = useSupabasePlayers();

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
              <Button
                onClick={() => navigate("/admin")}
                variant="outline"
                className="border-red-200 text-red-700 hover:bg-red-50"
              >
                <Shield className="w-4 h-4 mr-2" />
                Admin
              </Button>
              <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                Pro Scout
              </Badge>
              <Button variant="outline" onClick={() => navigate("/signin")}>
                Sign In
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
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
        <Tabs defaultValue="mock" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-6">
            <TabsTrigger value="mock" className="flex items-center space-x-2">
              <Users className="w-4 h-4" />
              <span>Sample Players ({filteredMockPlayers.length})</span>
            </TabsTrigger>
            <TabsTrigger
              value="database"
              className="flex items-center space-x-2"
            >
              <Database className="w-4 h-4" />
              <span>Database Players ({filteredSupabasePlayers.length})</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="mock">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900">
                Sample Player Database ({filteredMockPlayers.length} players)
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
                <PlayerCard key={player.id} player={player} />
              ))}
            </div>

            {filteredMockPlayers.length === 0 && (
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
                    <SupabasePlayerCard key={player.id} player={player} />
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
    </div>
  );
};

export default Index;
