import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Star, Users, Target, Shield } from "lucide-react";

const About = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                onClick={() => navigate("/")}
                className="flex items-center space-x-2"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Home</span>
              </Button>
              <div className="h-6 w-px bg-gray-300" />
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-green-600 rounded-full flex items-center justify-center">
                  <Star className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">
                    About ScoutPro
                  </h1>
                  <p className="text-sm text-gray-500">
                    Learn more about our platform
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <div className="w-20 h-20 bg-gradient-to-r from-blue-600 to-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <Star className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">ScoutPro</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            The ultimate professional soccer scouting platform designed to help
            scouts, coaches, and clubs discover and analyze talent from around
            the world.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Users className="w-5 h-5 text-blue-600" />
                <span>Player Database</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">
                Comprehensive database of players from major leagues including
                Premier League, La Liga, and more. Track player statistics,
                market values, and performance metrics.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Target className="w-5 h-5 text-green-600" />
                <span>Smart Scouting</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">
                Advanced filtering and search capabilities to find players by
                position, age, nationality, market value, and performance
                statistics. Build your perfect watchlist.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Shield className="w-5 h-5 text-purple-600" />
                <span>Professional Tools</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">
                Professional-grade tools for player management, detailed player
                profiles, video analysis, and comprehensive scouting reports for
                informed decision making.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Mission Section */}
        <Card className="mb-12">
          <CardHeader>
            <CardTitle className="text-2xl text-center">Our Mission</CardTitle>
          </CardHeader>
          <CardContent className="text-center">
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              To revolutionize soccer scouting by providing cutting-edge
              technology and comprehensive data analytics that empower scouts,
              coaches, and clubs to make informed decisions and discover the
              next generation of soccer talent.
            </p>
          </CardContent>
        </Card>

        {/* Features List */}
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl text-center">Key Features</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">
                  Player Management
                </h3>
                <ul className="text-gray-600 space-y-1">
                  <li>• Add and edit player profiles</li>
                  <li>• Track player statistics and performance</li>
                  <li>• Manage market values and transfers</li>
                  <li>• Video analysis and highlights</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">
                  Advanced Search
                </h3>
                <ul className="text-gray-600 space-y-1">
                  <li>• Filter by position, age, and nationality</li>
                  <li>• Search by league and club</li>
                  <li>• Market value range filtering</li>
                  <li>• Performance-based searches</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">
                  Watchlist System
                </h3>
                <ul className="text-gray-600 space-y-1">
                  <li>• Personal player watchlists</li>
                  <li>• Track favorite prospects</li>
                  <li>• Export and share lists</li>
                  <li>• Real-time updates</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">
                  Data Analytics
                </h3>
                <ul className="text-gray-600 space-y-1">
                  <li>• Comprehensive player statistics</li>
                  <li>• Performance trend analysis</li>
                  <li>• Market value tracking</li>
                  <li>• League comparisons</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* CTA Section */}
        <div className="text-center mt-12">
          <Button
            onClick={() => navigate("/")}
            className="bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 text-white px-8 py-3 text-lg"
          >
            Start Scouting Now
          </Button>
        </div>
      </div>
    </div>
  );
};

export default About;
