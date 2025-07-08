
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Calendar, Eye, Database } from "lucide-react";
import { SupabasePlayer } from "@/hooks/useSupabasePlayers";

interface SupabasePlayerCardProps {
  player: SupabasePlayer;
}

const SupabasePlayerCard = ({ player }: SupabasePlayerCardProps) => {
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

  const getInitials = (name: string | null) => {
    if (!name) return "??";
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  return (
    <Card className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-white border-l-4 border-l-blue-500">
      <CardContent className="p-6">
        {/* Header with Database Icon */}
        <div className="flex items-center justify-between mb-4">
          <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
            <Database className="w-3 h-3 mr-1" />
            Database
          </Badge>
          <div className="text-xs text-gray-500">
            ID: {player.id}
          </div>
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
            {player.team && (
              <div className="flex items-center space-x-2 text-sm text-gray-500">
                <MapPin className="w-4 h-4" />
                <span>{player.team}</span>
              </div>
            )}
          </div>
        </div>

        {/* Position */}
        <div className="flex items-center justify-between mb-4">
          <Badge className={getPositionColor(player.position)}>
            {player.position || "N/A"}
          </Badge>
          <div className="text-xs text-gray-500">
            Added: {new Date(player.created_at).toLocaleDateString()}
          </div>
        </div>

        {/* Action Button */}
        <Button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white">
          <Eye className="w-4 h-4 mr-2" />
          View Profile
        </Button>
      </CardContent>
    </Card>
  );
};

export default SupabasePlayerCard;
