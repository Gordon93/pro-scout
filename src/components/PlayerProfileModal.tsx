import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Calendar,
  MapPin,
  TrendingUp,
  Eye,
  Play,
  X,
  User,
  Flag,
  DollarSign,
} from "lucide-react";

interface Player {
  id: number;
  name: string | null;
  age: number | null;
  position: string | null;
  team: string | null;
  nationality: string | null;
  market_value: string | null;
  video_url: string | null;
  created_at: string;
}

interface PlayerProfileModalProps {
  player: Player | null;
  isOpen: boolean;
  onClose: () => void;
}

const PlayerProfileModal = ({
  player,
  isOpen,
  onClose,
}: PlayerProfileModalProps) => {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  if (!player) return null;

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
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();
  };

  const getVideoEmbedUrl = (url: string) => {
    // Handle YouTube URLs
    if (url.includes("youtube.com/watch?v=")) {
      const videoId = url.split("v=")[1]?.split("&")[0];
      return videoId ? `https://www.youtube.com/embed/${videoId}` : null;
    }
    // Handle YouTube short URLs
    if (url.includes("youtu.be/")) {
      const videoId = url.split("youtu.be/")[1]?.split("?")[0];
      return videoId ? `https://www.youtube.com/embed/${videoId}` : null;
    }
    // Handle Vimeo URLs
    if (url.includes("vimeo.com/")) {
      const videoId = url.split("vimeo.com/")[1]?.split("?")[0];
      return videoId ? `https://player.vimeo.com/video/${videoId}` : null;
    }
    return null;
  };

  const embedUrl = player.video_url ? getVideoEmbedUrl(player.video_url) : null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            <span className="flex items-center space-x-2">
              <User className="w-5 h-5" />
              <span>Player Profile</span>
            </span>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="w-4 h-4" />
            </Button>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Player Header */}
          <div className="flex items-start space-x-6">
            <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-2xl">
              {getInitials(player.name)}
            </div>
            <div className="flex-1">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                {player.name || "Unknown Player"}
              </h2>
              <div className="flex items-center space-x-4 text-gray-600">
                <div className="flex items-center space-x-1">
                  <Calendar className="w-4 h-4" />
                  <span>
                    {player.age ? `${player.age} years old` : "Age unknown"}
                  </span>
                </div>
                {player.nationality && (
                  <div className="flex items-center space-x-1">
                    <Flag className="w-4 h-4" />
                    <span>{player.nationality}</span>
                  </div>
                )}
                {player.team && (
                  <div className="flex items-center space-x-1">
                    <MapPin className="w-4 h-4" />
                    <span>{player.team}</span>
                  </div>
                )}
              </div>
            </div>
            <div className="text-right">
              <Badge className={getPositionColor(player.position)}>
                {player.position || "N/A"}
              </Badge>
              {player.market_value && (
                <div className="mt-2 flex items-center space-x-1 text-green-600">
                  <DollarSign className="w-4 h-4" />
                  <span className="font-semibold">{player.market_value}</span>
                </div>
              )}
            </div>
          </div>

          {/* Video Section */}
          {player.video_url && (
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Play className="w-5 h-5 text-red-500" />
                <h3 className="text-lg font-semibold text-gray-900">
                  Player Highlights
                </h3>
              </div>
              <div className="relative">
                {embedUrl ? (
                  <div className="aspect-video bg-gray-100 rounded-lg overflow-hidden">
                    <iframe
                      src={embedUrl}
                      title={`${player.name} highlights`}
                      className="w-full h-full"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                ) : (
                  <div className="aspect-video bg-gray-100 rounded-lg flex items-center justify-center">
                    <div className="text-center">
                      <Play className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                      <p className="text-gray-500">
                        Video format not supported
                      </p>
                      <Button
                        variant="outline"
                        size="sm"
                        className="mt-2"
                        onClick={() => window.open(player.video_url!, "_blank")}
                      >
                        <Eye className="w-4 h-4 mr-2" />
                        Open in New Tab
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Player Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">
                Basic Information
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Player ID:</span>
                  <span className="font-mono text-sm">{player.id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Name:</span>
                  <span className="font-medium">
                    {player.name || "Not specified"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Age:</span>
                  <span>
                    {player.age ? `${player.age} years` : "Not specified"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Position:</span>
                  <Badge
                    variant="outline"
                    className={getPositionColor(player.position)}
                  >
                    {player.position || "Not specified"}
                  </Badge>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">
                Club & Market Information
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Team:</span>
                  <span>{player.team || "Not specified"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Nationality:</span>
                  <span>{player.nationality || "Not specified"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Market Value:</span>
                  <span className="font-semibold text-green-600">
                    {player.market_value || "Not specified"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Added:</span>
                  <span className="text-sm text-gray-500">
                    {new Date(player.created_at).toLocaleDateString()}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end space-x-3 pt-4 border-t">
            {player.video_url && (
              <Button
                variant="outline"
                onClick={() => window.open(player.video_url!, "_blank")}
                className="border-red-200 text-red-700 hover:bg-red-50"
              >
                <Play className="w-4 h-4 mr-2" />
                Watch Full Video
              </Button>
            )}
            <Button onClick={onClose}>
              <Eye className="w-4 h-4 mr-2" />
              Close Profile
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PlayerProfileModal;
