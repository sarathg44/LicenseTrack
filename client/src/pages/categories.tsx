import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Header } from "@/components/layout/header";
import { Tags, Edit, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import type { Category } from "@shared/schema";

export default function Categories() {
  const [searchQuery, setSearchQuery] = useState("");
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: categories = [], isLoading } = useQuery<Category[]>({
    queryKey: ["/api/categories"],
  });

  // Filter categories by search query
  const filteredCategories = categories.filter(category => {
    if (!searchQuery) return true;
    const query = searchQuery.toLowerCase();
    return (
      category.name.toLowerCase().includes(query) ||
      category.description?.toLowerCase().includes(query)
    );
  });

  const handleAddCategory = () => {
    toast({
      title: "Add Category",
      description: "Opening category creation form",
    });
  };

  const handleEditCategory = (category: Category) => {
    toast({
      title: "Edit Category",
      description: `Editing ${category.name}`,
    });
  };

  const handleDeleteCategory = (category: Category) => {
    toast({
      title: "Delete Category",
      description: `Are you sure you want to delete ${category.name}?`,
    });
  };

  if (isLoading) {
    return (
      <div className="ml-64">
        <Header
          title="Categories"
          subtitle="Organize your software licenses by categories"
          onSearch={setSearchQuery}
          onAddNew={handleAddCategory}
        />
        <main className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <Card key={i} className="animate-pulse">
                <CardContent className="p-6">
                  <div className="h-12 bg-slate-200 rounded mb-4"></div>
                  <div className="h-4 bg-slate-200 rounded mb-2"></div>
                  <div className="h-4 bg-slate-200 rounded w-2/3"></div>
                </CardContent>
              </Card>
            ))}
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="ml-64">
      <Header
        title="Categories"
        subtitle="Organize your software licenses by categories"
        onSearch={setSearchQuery}
        onAddNew={handleAddCategory}
      />
      
      <main className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCategories.map((category) => (
            <Card key={category.id} className="border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <div 
                      className="w-12 h-12 rounded-lg flex items-center justify-center"
                      style={{ backgroundColor: category.color + '20', color: category.color }}
                    >
                      <Tags className="h-6 w-6" />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-lg font-semibold text-slate-900">
                        {category.name}
                      </CardTitle>
                      <p className="text-sm text-slate-500">
                        Created {new Date(category.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleEditCategory(category)}
                      className="h-8 w-8 p-0"
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDeleteCategory(category)}
                      className="h-8 w-8 p-0 text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {category.description && (
                    <p className="text-sm text-slate-600">
                      {category.description}
                    </p>
                  )}
                  
                  <div className="pt-2">
                    <Badge 
                      variant="secondary" 
                      className="text-white"
                      style={{ backgroundColor: category.color }}
                    >
                      {category.name}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredCategories.length === 0 && !isLoading && (
          <Card className="border border-slate-200">
            <CardContent className="p-12 text-center">
              <Tags className="h-12 w-12 text-slate-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-slate-900 mb-2">No categories found</h3>
              <p className="text-slate-600 mb-4">
                {searchQuery ? 'No categories match your search criteria.' : 'Get started by adding your first category.'}
              </p>
              <Button onClick={handleAddCategory} className="bg-brand-600 hover:bg-brand-700">
                Add Category
              </Button>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  );
}
