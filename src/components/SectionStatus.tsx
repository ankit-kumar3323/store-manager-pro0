import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { MapPin, Package } from "lucide-react";

export interface Section {
  id: string;
  floor: number;
  section: string;
  subsection: string;
  currentStock: number;
  maxCapacity: number;
  capacity: 'empty' | 'partial' | 'full';
}

interface SectionStatusProps {
  sections: Section[];
  title: string;
}

export function SectionStatus({ sections, title }: SectionStatusProps) {
  const getCapacityPercentage = (current: number, max: number) => {
    return (current / max) * 100;
  };

  const getProgressColor = (capacity: string) => {
    switch (capacity) {
      case 'empty': return 'bg-red-500';
      case 'partial': return 'bg-yellow-500';
      case 'full': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <Card className="mb-4">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2">
          <Package className="h-5 w-5" />
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {sections.map((section) => (
            <div key={section.id} className="border border-border rounded-lg p-3">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-primary" />
                  <span className="font-medium">
                    Floor {section.floor} • {section.section} • {section.subsection}
                  </span>
                </div>
                <Badge 
                  variant={section.capacity === 'empty' ? 'destructive' : 
                          section.capacity === 'partial' ? 'secondary' : 'default'}
                >
                  {section.capacity.charAt(0).toUpperCase() + section.capacity.slice(1)}
                </Badge>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>{section.currentStock} / {section.maxCapacity} items</span>
                  <span>{Math.round(getCapacityPercentage(section.currentStock, section.maxCapacity))}%</span>
                </div>
                <Progress 
                  value={getCapacityPercentage(section.currentStock, section.maxCapacity)}
                  className="h-2"
                />
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}