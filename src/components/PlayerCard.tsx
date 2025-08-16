import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Calendar, TrendingUp, Eye, Heart } from "lucide-react";

interface Player {
  id: number;
  name: string;
  age: number;
  position: string;
  club: string;
  league: string;
  nationality: string;
  overallRating: number;
  marketValue: string;
  goals: number;
  assists: number;
  image: string;
  strengths: string[];
}

interface PlayerCardProps {
  player: Player;
  isInWatchlist?: boolean;
  onToggleWatchlist?: () => void;
  onViewProfile?: () => void;
}

const PlayerCard = ({
  player,
  isInWatchlist = false,
  onToggleWatchlist,
  onViewProfile,
}: PlayerCardProps) => {
  const getPositionColor = (position: string) => {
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

  const getRatingColor = (rating: number) => {
    if (rating >= 85) return "text-green-600 bg-green-50";
    if (rating >= 75) return "text-blue-600 bg-blue-50";
    if (rating >= 65) return "text-yellow-600 bg-yellow-50";
    return "text-gray-600 bg-gray-50";
  };

  return (
    <Card className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-white">
      <CardContent className="p-6">
        {/* Player Image and Basic Info */}
        <div className="flex items-start space-x-4 mb-4">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-green-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
            {player.name
              .split(" ")
              .map((n) => n[0])
              .join("")}
          </div>
          <div className="flex-1">
            <h3 className="font-bold text-lg text-gray-900 group-hover:text-blue-600 transition-colors">
              {player.name}
            </h3>
            <div className="flex items-center space-x-2 text-sm text-gray-500 mb-2">
              <Calendar className="w-4 h-4" />
              <span>{player.age} years</span>
              <span>•</span>
              <span>{player.nationality}</span>
            </div>
            <div className="flex items-center space-x-2 text-sm text-gray-500">
              <MapPin className="w-4 h-4" />
              <span>{player.club}</span>
              <span>•</span>
              <span>{player.league}</span>
            </div>
          </div>
        </div>

        {/* Position and Rating */}
        <div className="flex items-center justify-between mb-4">
          <Badge className={getPositionColor(player.position)}>
            {player.position}
          </Badge>
          <div
            className={`px-3 py-1 rounded-full font-bold text-lg ${getRatingColor(
              player.overallRating
            )}`}
          >
            {player.overallRating}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 mb-4">
          <div className="text-center">
            <div className="text-lg font-bold text-gray-900">
              {player.goals}
            </div>
            <div className="text-xs text-gray-500">Goals</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold text-gray-900">
              {player.assists}
            </div>
            <div className="text-xs text-gray-500">Assists</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold text-green-600">
              {player.marketValue}
            </div>
            <div className="text-xs text-gray-500">Value</div>
          </div>
        </div>

        {/* Strengths */}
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

        {/* Action Buttons */}
        <div className="flex space-x-2">
          <Button
            className="flex-1 bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 text-white"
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

export default PlayerCard;
