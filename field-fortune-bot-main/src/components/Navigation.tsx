import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { 
  Home, 
  Calculator, 
  Camera, 
  MessageSquare, 
  Grid3X3,
  Sprout,
  CloudSun,
  CalendarDays
} from "lucide-react";

const Navigation: React.FC = () => {
  const location = useLocation();

  const navItems = [
    { path: "/", label: "Home", icon: Home },
    { path: "/features", label: "Features", icon: Grid3X3 },
    { path: "/dashboard", label: "Yield Calculator", icon: Calculator },
    { path: "/analyzer", label: "Crop Analyzer", icon: Camera },
    { path: "/weather", label: "Weather", icon: CloudSun },
    { path: "/weather-analysis", label: "Weather Analysis", icon: CalendarDays },
    { path: "/chatbot", label: "AI Assistant", icon: MessageSquare },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <Sprout className="h-6 w-6 text-green-600" />
            <span className="font-bold text-xl">Field Fortune Bot</span>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              
              return (
                <Button
                  key={item.path}
                  variant={isActive ? "default" : "ghost"}
                  size="sm"
                  asChild
                  className="flex items-center space-x-2"
                >
                  <Link to={item.path}>
                    <Icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </Link>
                </Button>
              );
            })}
          </div>

          {/* Mobile Navigation */}
          <div className="md:hidden">
            <Button variant="ghost" size="sm">
              <Grid3X3 className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
