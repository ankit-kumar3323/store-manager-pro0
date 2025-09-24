import { Badge } from "./ui/badge";
import { Store, Wifi } from "lucide-react";

export function StoreHeader() {
  return (
    <div className="bg-primary text-primary-foreground p-4 rounded-lg mb-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Store className="h-6 w-6" />
          <div>
            <h1 className="font-medium">Store Management</h1>
            <p className="text-primary-foreground/80">Merchandise Locator</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Wifi className="h-4 w-4" />
          <Badge variant="secondary" className="bg-green-500 text-white">
            Online
          </Badge>
        </div>
      </div>
    </div>
  );
}