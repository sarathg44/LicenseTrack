import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Plus } from "lucide-react";

interface HeaderProps {
  title: string;
  subtitle: string;
  onSearch?: (query: string) => void;
  onAddNew?: () => void;
  showAddButton?: boolean;
}

export function Header({ 
  title, 
  subtitle, 
  onSearch, 
  onAddNew, 
  showAddButton = true 
}: HeaderProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);
    onSearch?.(query);
  };

  return (
    <header className="bg-white border-b border-slate-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-slate-900">{title}</h2>
          <p className="text-sm text-slate-600 mt-1">{subtitle}</p>
        </div>
        <div className="flex items-center space-x-4">
          {onSearch && (
            <div className="relative">
              <Input
                type="text"
                placeholder="Search licenses..."
                value={searchQuery}
                onChange={handleSearchChange}
                className="w-80 pl-10"
              />
              <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
            </div>
          )}
          
          {showAddButton && onAddNew && (
            <Button onClick={onAddNew} className="bg-brand-600 hover:bg-brand-700">
              <Plus className="h-4 w-4 mr-2" />
              Add License
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}
