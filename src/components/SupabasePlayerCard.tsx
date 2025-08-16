import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  MapPin,
  Calendar,
  Eye,
  Database,
  TrendingUp,
  Heart,
} from "lucide-react";
import { SupabasePlayer } from "@/hooks/useSupabasePlayers";

interface SupabasePlayerCardProps {
  player: SupabasePlayer;
  isInWatchlist?: boolean;
  onToggleWatchlist?: () => void;
  onViewProfile?: () => void;
}

const SupabasePlayerCard = ({
  player,
  isInWatchlist = false,
  onToggleWatchlist,
  onViewProfile,
}: SupabasePlayerCardProps) => {
  const getPositionColor = (position: string | null) => {
    if (!position) return "bg-gray-100 text-gray-800";

    const colors: { [key: string]: string } = {
      GK: "bg-yellow-100 text-yellow-800",
      CB: "bg-red-100 text-red-800",
      LB: "bg-blue-100 text-blue-800",
      RB: "bg-blue-100 text-blue-800",
      CDM: "bg-purple-100 text-purple-800",
      CM: "bg-green-100 text-green-800",
      CAM: "bg-orange-100 text-orange-800",
      LW: "bg-pink-100 text-pink-800",
      RW: "bg-pink-100 text-pink-800",
      ST: "bg-indigo-100 text-indigo-800",
    };
    return colors[position] || "bg-gray-100 text-gray-800";
  };

  const getRatingColor = (rating: number | null) => {
    if (!rating) return "text-gray-600 bg-gray-50";
    if (rating >= 85) return "text-green-600 bg-green-50";
    if (rating >= 75) return "text-blue-600 bg-blue-50";
    if (rating >= 65) return "text-yellow-600 bg-yellow-50";
    return "text-gray-600 bg-gray-50";
  };

  const getInitials = (name: string | null) => {
    if (!name) return "??";
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();
  };

  // Use club if available, otherwise fall back to team
  const displayClub = player.club || player.team;
  const displayGoals = player.goals || 0;
  const displayAssists = player.assists || 0;

  return (
    <Card className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-white border-l-4 border-l-blue-500">
      <CardContent className="p-6">
        {/* Header with Database Icon */}
        <div className="flex items-center justify-between mb-4">
          <Badge
            variant="outline"
            className="bg-blue-50 text-blue-700 border-blue-200"
          >
            <Database className="w-3 h-3 mr-1" />
            Database
          </Badge>
          <div className="text-xs text-gray-500">ID: {player.id}</div>
        </div>

        {/* Player Image and Basic Info */}
        <div className="flex items-start space-x-4 mb-4">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
            {getInitials(player.name)}
          </div>
          <div className="flex-1">
            <h3 className="font-bold text-lg text-gray-900 group-hover:text-blue-600 transition-colors">
              {player.name || "Unknown Player"}
            </h3>
            <div className="flex items-center space-x-2 text-sm text-gray-500 mb-2">
              <Calendar className="w-4 h-4" />
              <span>{player.age ? `${player.age} years` : "Age unknown"}</span>
              {player.nationality && (
                <>
                  <span>•</span>
                  <span>{player.nationality}</span>
                </>
              )}
            </div>
            <div className="flex items-center space-x-2 text-sm text-gray-500">
              <MapPin className="w-4 h-4" />
              <span>{displayClub || "No club"}</span>
              {player.league && (
                <>
                  <span>•</span>
                  <span>{player.league}</span>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Position, Market Value, and Rating */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <Badge className={getPositionColor(player.position)}>
              {player.position || "N/A"}
            </Badge>
            {player.market_value && (
              <Badge
                variant="outline"
                className="bg-green-50 text-green-700 border-green-200"
              >
                {player.market_value}
              </Badge>
            )}
          </div>
          {player.overall_rating && (
            <div
              className={`px-3 py-1 rounded-full font-bold text-lg ${getRatingColor(
                player.overall_rating
              )}`}
            >
              {player.overall_rating}
            </div>
          )}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 mb-4">
          <div className="text-center">
            <div className="text-lg font-bold text-gray-900">
              {displayGoals}
            </div>
            <div className="text-xs text-gray-500">Goals</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold text-gray-900">
              {displayAssists}
            </div>
            <div className="text-xs text-gray-500">Assists</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold text-green-600">
              {player.market_value || "N/A"}
            </div>
            <div className="text-xs text-gray-500">Market Value</div>
          </div>
        </div>

        {/* Strengths */}
        {player.strengths && player.strengths.length > 0 && (
          <div className="mb-4">
            <div className="text-sm font-medium text-gray-700 mb-2">
              Key Strengths
            </div>
            <div className="flex flex-wrap gap-1">
              {player.strengths.slice(0, 3).map((strength, index) => (
                <Badge key={index} variant="outline" className="text-xs">
                  {strength}
                </Badge>
              ))}
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex space-x-2">
          <Button
            className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white"
            onClick={onViewProfile}
          >
            <Eye className="w-4 h-4 mr-2" />
            View Profile
          </Button>
          {onToggleWatchlist && (
            <Button
              variant="outline"
              size="sm"
              onClick={onToggleWatchlist}
              className={`${
                isInWatchlist
                  ? "border-red-200 text-red-700 hover:bg-red-50"
                  : "border-pink-200 text-pink-700 hover:bg-pink-50"
              }`}
            >
              <Heart
                className={`w-4 h-4 ${isInWatchlist ? "fill-current" : ""}`}
              />
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default SupabasePlayerCard;
