import React from "react";
import { useNavigate } from "react-router-dom";
import {
  Card,
  CardHeader,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Utensils, CheckSquare, FolderKanban } from "lucide-react";

interface FeatureCardProps {
  title: string;
  icon: "calendar" | "meal" | "chore" | "project";
  color: string;
  children?: React.ReactNode;
  onViewFull?: () => void;
  route?: string;
}

const iconMap = {
  calendar: Calendar,
  meal: Utensils,
  chore: CheckSquare,
  project: FolderKanban,
};

const FeatureCard = ({
  title = "Feature",
  icon = "calendar",
  color = "bg-blue-500",
  children,
  onViewFull,
  route,
}: FeatureCardProps) => {
  const navigate = useNavigate();
  const IconComponent = iconMap[icon];

  const handleViewFull = () => {
    if (onViewFull) {
      onViewFull();
    } else if (route) {
      navigate(route);
    } else {
      console.log(`View ${title} clicked`);
    }
  };

  return (
    <Card className="w-full h-full overflow-hidden flex flex-col bg-white">
      <CardHeader
        className={`${color} text-white p-4 flex flex-row items-center gap-3`}
      >
        <div className="bg-white/20 p-2 rounded-lg">
          <IconComponent className="h-6 w-6" />
        </div>
        <h3 className="text-xl font-bold">{title}</h3>
      </CardHeader>

      <CardContent className="flex-grow p-4 overflow-auto">
        {children || (
          <div className="h-full flex items-center justify-center text-muted-foreground">
            <p>No preview available</p>
          </div>
        )}
      </CardContent>

      <CardFooter className="p-4 border-t bg-muted/20">
        <Button
          onClick={handleViewFull}
          variant="outline"
          className="ml-auto hover:bg-muted"
        >
          View Full
        </Button>
      </CardFooter>
    </Card>
  );
};

export default FeatureCard;
