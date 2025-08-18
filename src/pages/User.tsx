import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { toast } from "sonner";
import {
  ArrowLeft,
  Plus,
  Save,
  Trash2,
  Edit,
  User,
  Database,
  AlertTriangle,
  LogOut,
  Search,
  Eye,
} from "lucide-react";
import type { TablesInsert } from "@/integrations/supabase/types";

interface PlayerFormData {
  name: string;
  age: number | null;
  position: string;
  team: string;
  nationality: string;
  market_value: string;
  video_url: string;
}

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

const UserPanel = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [isAddingPlayer, setIsAddingPlayer] = useState(false);
  const [editingPlayer, setEditingPlayer] = useState<Player | null>(null);

  const [isAuthChecking, setIsAuthChecking] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    let isMounted = true;
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!isMounted) return;
      setIsAuthenticated(!!session);
      setIsAuthChecking(false);
      if (!session) navigate("/signin");
    });
    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        if (!isMounted) return;
        setIsAuthenticated(!!session);
        if (!session) navigate("/signin");
      }
    );
    return () => {
      isMounted = false;
      listener.subscription.unsubscribe();
    };
  }, [navigate]);

  const [formData, setFormData] = useState<PlayerFormData>({
    name: "",
    age: null,
    position: "",
    team: "",
    nationality: "",
    market_value: "",
    video_url: "",
  });

  const [playerSearch, setPlayerSearch] = useState("");

  // Fetch all players
  const {
    data: players,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["players"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("Players")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Error fetching players:", error);
        throw error;
      }

      return data as Player[];
    },
    enabled: isAuthenticated,
  });

  const filteredPlayers = useMemo(() => {
    if (!players) return [];
    const q = playerSearch.trim().toLowerCase();
    if (!q) return players;
    return players.filter((p) => {
      const idMatch = String(p.id).includes(q);
      const nameMatch = (p.name || "").toLowerCase().includes(q);
      const teamMatch = (p.team || "").toLowerCase().includes(q);
      const natMatch = (p.nationality || "").toLowerCase().includes(q);
      const posMatch = (p.position || "").toLowerCase().includes(q);
      const mvMatch = (p.market_value || "").toLowerCase().includes(q);
      return (
        idMatch || nameMatch || teamMatch || natMatch || posMatch || mvMatch
      );
    });
  }, [players, playerSearch]);

  // Add player mutation
  const addPlayerMutation = useMutation({
    mutationFn: async (playerData: TablesInsert<"Players">) => {
      const { data, error } = await supabase
        .from("Players")
        .insert([playerData])
        .select()
        .single();

      if (error) {
        console.error("Error adding player:", error);
        throw error;
      }

      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["players"] });
      queryClient.invalidateQueries({ queryKey: ["supabase-players"] });
      toast.success("Player added successfully!");
      resetForm();
      setIsAddingPlayer(false);
    },
    onError: (error) => {
      console.error("Error adding player:", error);
      toast.error("Failed to add player. Please try again.");
    },
  });

  // Edit player mutation
  const editPlayerMutation = useMutation({
    mutationFn: async ({
      playerId,
      playerData,
    }: {
      playerId: number;
      playerData: TablesInsert<"Players">;
    }) => {
      const { data, error } = await supabase
        .from("Players")
        .update(playerData)
        .eq("id", playerId)
        .select()
        .single();

      if (error) {
        console.error("Error updating player:", error);
        throw error;
      }

      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["players"] });
      queryClient.invalidateQueries({ queryKey: ["supabase-players"] });
      toast.success("Player updated successfully!");
      setEditingPlayer(null);
      setIsAddingPlayer(false);
      resetForm();
    },
    onError: (error) => {
      console.error("Error updating player:", error);
      toast.error("Failed to update player. Please try again.");
    },
  });

  // Delete player mutation
  const deletePlayerMutation = useMutation({
    mutationFn: async (playerId: number) => {
      const { error } = await supabase
        .from("Players")
        .delete()
        .eq("id", playerId);

      if (error) {
        console.error("Error deleting player:", error);
        throw error;
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["players"] });
      queryClient.invalidateQueries({ queryKey: ["supabase-players"] });
      toast.success("Player deleted successfully!");
    },
    onError: (error) => {
      console.error("Error deleting player:", error);
      toast.error("Failed to delete player. Please try again.");
    },
  });

  const handleInputChange = (field: keyof PlayerFormData, value: any) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const resetForm = () => {
    setFormData({
      name: "",
      age: null,
      position: "",
      team: "",
      nationality: "",
      market_value: "",
      video_url: "",
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      toast.error("Player name is required");
      return;
    }

    const playerData = {
      name: formData.name.trim(),
      age: formData.age,
      position: formData.position || null,
      team: formData.team.trim() || null,
      nationality: formData.nationality.trim() || null,
      market_value: formData.market_value.trim() || null,
      video_url: formData.video_url.trim() || null,
    };

    if (editingPlayer) {
      // Edit mode
      editPlayerMutation.mutate({
        playerId: editingPlayer.id,
        playerData: playerData as TablesInsert<"Players">,
      });
    } else {
      // Add mode
      addPlayerMutation.mutate(playerData as TablesInsert<"Players">);
    }
  };

  const handleEditPlayer = (player: Player) => {
    setEditingPlayer(player);
    setFormData({
      name: player.name || "",
      age: player.age,
      position: player.position || "",
      team: player.team || "",
      nationality: player.nationality || "",
      market_value: player.market_value || "",
      video_url: player.video_url || "",
    });
    setIsAddingPlayer(true); // Show the form
  };

  const handleCancelEdit = () => {
    setEditingPlayer(null);
    resetForm();
    setIsAddingPlayer(false);
  };

  const handleDeletePlayer = (playerId: number, playerName: string) => {
    if (confirm(`Are you sure you want to delete ${playerName}?`)) {
      deletePlayerMutation.mutate(playerId);
    }
  };

  const handleSignOut = async () => {
    try {
      await supabase.auth.signOut();
      toast.success("Signed out");
      navigate("/");
    } catch (err: any) {
      toast.error(err.message || "Failed to sign out");
    }
  };

  const positions = [
    "GK",
    "CB",
    "LB",
    "RB",
    "CDM",
    "CM",
    "CAM",
    "LW",
    "RW",
    "ST",
  ];

  if (isAuthChecking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="w-6 h-6 border-2 border-gray-300 border-t-gray-600 rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-r from-red-600 to-orange-600 rounded-full flex items-center justify-center">
                  <Database className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">
                    Manage Players
                  </h1>
                  <p className="text-sm text-gray-500">
                    Add and remove players from the database
                  </p>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Button
                variant="ghost"
                onClick={() => navigate("/about")}
                className="text-blue-900 hover:text-blue-800 hover:bg-blue-50"
              >
                About
              </Button>
              <Button variant="outline" onClick={handleSignOut}>
                <LogOut className="w-4 h-4 mr-2" />
                Sign Out
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Overview */}
        <div className="flex items-center justify-center gap-8 mb-8">
          <Card className="max-w-sm">
            <CardContent className="p-6">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <User className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">
                    Total Players
                  </p>
                  <p className="text-2xl font-bold text-gray-900">
                    {isLoading ? "..." : players?.length || 0}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          {!editingPlayer && !isAddingPlayer && (
            <Button
              onClick={() => setIsAddingPlayer(true)}
              className="bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 text-white"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Player
            </Button>
          )}
        </div>

        {/* Add Player Form */}
        {isAddingPlayer && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                {editingPlayer ? (
                  <Edit className="w-5 h-5" />
                ) : (
                  <Plus className="w-5 h-5" />
                )}
                <span>{editingPlayer ? "Edit Player" : "Add New Player"}</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Player Name *</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) =>
                        handleInputChange("name", e.target.value)
                      }
                      placeholder="Enter player name"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="age">Age</Label>
                    <Input
                      id="age"
                      type="number"
                      min="16"
                      max="45"
                      value={formData.age || ""}
                      onChange={(e) =>
                        handleInputChange(
                          "age",
                          e.target.value ? parseInt(e.target.value) : null
                        )
                      }
                      placeholder="Enter age"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="position">Position</Label>
                    <Select
                      value={formData.position}
                      onValueChange={(value) =>
                        handleInputChange("position", value)
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select position" />
                      </SelectTrigger>
                      <SelectContent>
                        {positions.map((position) => (
                          <SelectItem key={position} value={position}>
                            {position}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="team">Team</Label>
                    <Input
                      id="team"
                      value={formData.team}
                      onChange={(e) =>
                        handleInputChange("team", e.target.value)
                      }
                      placeholder="Enter team name"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="nationality">Nationality</Label>
                    <Input
                      id="nationality"
                      value={formData.nationality}
                      onChange={(e) =>
                        handleInputChange("nationality", e.target.value)
                      }
                      placeholder="Enter nationality"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="market_value">Market Value</Label>
                    <Input
                      id="market_value"
                      value={formData.market_value}
                      onChange={(e) =>
                        handleInputChange("market_value", e.target.value)
                      }
                      placeholder="e.g., €50M, £40M, $60M"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="video_url">Video URL</Label>
                    <Input
                      id="video_url"
                      type="url"
                      value={formData.video_url}
                      onChange={(e) =>
                        handleInputChange("video_url", e.target.value)
                      }
                      placeholder="https://youtube.com/watch?v=..."
                    />
                    <p className="text-xs text-gray-500">
                      Paste a YouTube, Vimeo, or other video URL
                    </p>
                  </div>
                </div>
                <div className="flex justify-end space-x-4 mt-6">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleCancelEdit}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    disabled={
                      addPlayerMutation.isPending ||
                      editPlayerMutation.isPending
                    }
                    className="bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700"
                  >
                    {addPlayerMutation.isPending ||
                    editPlayerMutation.isPending ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                        {editingPlayer
                          ? "Updating Player..."
                          : "Adding Player..."}
                      </>
                    ) : (
                      <>
                        <Save className="w-4 h-4 mr-2" />
                        {editingPlayer ? "Update Player" : "Add Player"}
                      </>
                    )}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        {/* Players Table */}
        <Card>
          <CardHeader className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <CardTitle className="flex items-center space-x-2">
              <Database className="w-5 h-5" />
              <span>All Players ({filteredPlayers.length})</span>
            </CardTitle>
            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <Input
                value={playerSearch}
                onChange={(e) => setPlayerSearch(e.target.value)}
                placeholder="Search by name, team, nationality, position, ID..."
                className="pl-9"
              />
            </div>
          </CardHeader>
          <CardContent>
            {isLoading && (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
                  <Database className="w-8 h-8 text-blue-500" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  Loading players...
                </h3>
                <p className="text-gray-500">Fetching data from database</p>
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

            {!isLoading &&
              !error &&
              filteredPlayers &&
              filteredPlayers.length > 0 && (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>ID</TableHead>
                        <TableHead>Name</TableHead>
                        <TableHead>Age</TableHead>
                        <TableHead>Position</TableHead>
                        <TableHead>Team</TableHead>
                        <TableHead>Nationality</TableHead>
                        <TableHead>Market Value</TableHead>
                        <TableHead>Video</TableHead>
                        <TableHead>Created</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredPlayers.map((player) => (
                        <TableRow key={player.id}>
                          <TableCell className="font-mono text-sm">
                            {player.id}
                          </TableCell>
                          <TableCell className="font-medium">
                            {player.name || "Unknown"}
                          </TableCell>
                          <TableCell>{player.age || "N/A"}</TableCell>
                          <TableCell>
                            <Badge variant="outline">
                              {player.position || "N/A"}
                            </Badge>
                          </TableCell>
                          <TableCell>{player.team || "N/A"}</TableCell>
                          <TableCell>{player.nationality || "N/A"}</TableCell>
                          <TableCell>
                            <Badge variant="secondary">
                              {player.market_value || "N/A"}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            {player.video_url ? (
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() =>
                                  window.open(player.video_url!, "_blank")
                                }
                                className="text-blue-600 hover:text-blue-700"
                              >
                                <Eye className="w-3 h-3 mr-1" />
                                Watch
                              </Button>
                            ) : (
                              <span className="text-gray-400 text-sm">
                                No video
                              </span>
                            )}
                          </TableCell>
                          <TableCell className="text-sm text-gray-500">
                            {new Date(player.created_at).toLocaleDateString()}
                          </TableCell>
                          <TableCell>
                            <div className="flex space-x-2">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleEditPlayer(player)}
                              >
                                <Edit className="w-3 h-3" />
                              </Button>
                              <Button
                                variant="destructive"
                                size="sm"
                                onClick={() =>
                                  handleDeletePlayer(
                                    player.id,
                                    player.name || "Unknown"
                                  )
                                }
                                disabled={deletePlayerMutation.isPending}
                              >
                                <Trash2 className="w-3 h-3" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}

            {!isLoading &&
              !error &&
              filteredPlayers &&
              filteredPlayers.length === 0 && (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Search className="w-8 h-8 text-gray-400" />
                  </div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    No players match your search
                  </h3>
                  <p className="text-gray-500">
                    Try a different name, team, nationality, position or ID
                  </p>
                </div>
              )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default UserPanel;
