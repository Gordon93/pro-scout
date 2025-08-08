import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { ArrowLeft, Plus, Save, User } from "lucide-react";
import type { TablesInsert } from "@/integrations/supabase/types";

interface PlayerFormData {
  name: string;
  age: number | null;
  position: string;
  team: string;
  nationality: string;
  market_value: string;
}

const AddPlayer = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [formData, setFormData] = useState<PlayerFormData>({
    name: "",
    age: null,
    position: "",
    team: "",
    nationality: "",
    market_value: "",
  });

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
      queryClient.invalidateQueries({ queryKey: ["supabase-players"] });
      toast.success("Player added successfully!");
      navigate("/");
    },
    onError: (error) => {
      console.error("Error adding player:", error);
      toast.error("Failed to add player. Please try again.");
    },
  });

  const handleInputChange = (field: keyof PlayerFormData, value: any) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validate required fields
    if (!formData.name.trim()) {
      toast.error("Player name is required");
      return;
    }

    // Prepare data for Supabase
    const playerData = {
      name: formData.name.trim(),
      age: formData.age,
      position: formData.position || null,
      team: formData.team.trim() || null,
      nationality: formData.nationality.trim() || null,
      market_value: formData.market_value.trim() || null,
    };

    addPlayerMutation.mutate(playerData as TablesInsert<"Players">);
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                onClick={() => navigate("/")}
                className="flex items-center space-x-2"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Players</span>
              </Button>
              <div className="h-6 w-px bg-gray-300" />
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-green-600 rounded-full flex items-center justify-center">
                  <Plus className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">
                    Add New Player
                  </h1>
                  <p className="text-sm text-gray-500">
                    Add a player to your database
                  </p>
                </div>
              </div>
            </div>
            <Badge variant="secondary" className="bg-green-100 text-green-800">
              <Plus className="w-3 h-3 mr-1" />
              New Player
            </Badge>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Basic Information */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <User className="w-5 h-5" />
                  <span>Basic Information</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
              </CardContent>
            </Card>
          </div>

          {/* Submit Button */}
          <div className="mt-8 flex justify-end space-x-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => navigate("/")}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={addPlayerMutation.isPending}
              className="bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700"
            >
              {addPlayerMutation.isPending ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                  Adding Player...
                </>
              ) : (
                <>
                  <Save className="w-4 h-4 mr-2" />
                  Add Player
                </>
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddPlayer;
