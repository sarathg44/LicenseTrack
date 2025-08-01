import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Header } from "@/components/layout/header";
import { Building, Mail, Phone, Globe, Edit, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import type { Vendor } from "@shared/schema";

export default function Vendors() {
  const [searchQuery, setSearchQuery] = useState("");
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: vendors = [], isLoading } = useQuery<Vendor[]>({
    queryKey: ["/api/vendors"],
  });

  // Filter vendors by search query
  const filteredVendors = vendors.filter(vendor => {
    if (!searchQuery) return true;
    const query = searchQuery.toLowerCase();
    return (
      vendor.name.toLowerCase().includes(query) ||
      vendor.contactEmail?.toLowerCase().includes(query)
    );
  });

  const handleAddVendor = () => {
    toast({
      title: "Add Vendor",
      description: "Opening vendor creation form",
    });
  };

  const handleEditVendor = (vendor: Vendor) => {
    toast({
      title: "Edit Vendor",
      description: `Editing ${vendor.name}`,
    });
  };

  const handleDeleteVendor = (vendor: Vendor) => {
    toast({
      title: "Delete Vendor",
      description: `Are you sure you want to delete ${vendor.name}?`,
    });
  };

  if (isLoading) {
    return (
      <div className="ml-64">
        <Header
          title="Vendors"
          subtitle="Manage your software vendors and suppliers"
          onSearch={setSearchQuery}
          onAddNew={handleAddVendor}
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
        title="Vendors"
        subtitle="Manage your software vendors and suppliers"
        onSearch={setSearchQuery}
        onAddNew={handleAddVendor}
      />
      
      <main className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredVendors.map((vendor) => (
            <Card key={vendor.id} className="border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-brand-100 rounded-lg flex items-center justify-center">
                      <Building className="h-6 w-6 text-brand-600" />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-lg font-semibold text-slate-900">
                        {vendor.name}
                      </CardTitle>
                      <p className="text-sm text-slate-500">
                        Vendor since {new Date(vendor.createdAt).getFullYear()}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleEditVendor(vendor)}
                      className="h-8 w-8 p-0"
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDeleteVendor(vendor)}
                      className="h-8 w-8 p-0 text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {vendor.contactEmail && (
                    <div className="flex items-center space-x-2 text-sm">
                      <Mail className="h-4 w-4 text-slate-400" />
                      <span className="text-slate-600">{vendor.contactEmail}</span>
                    </div>
                  )}
                  
                  {vendor.contactPhone && (
                    <div className="flex items-center space-x-2 text-sm">
                      <Phone className="h-4 w-4 text-slate-400" />
                      <span className="text-slate-600">{vendor.contactPhone}</span>
                    </div>
                  )}
                  
                  {vendor.website && (
                    <div className="flex items-center space-x-2 text-sm">
                      <Globe className="h-4 w-4 text-slate-400" />
                      <a 
                        href={vendor.website} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-brand-600 hover:text-brand-700 hover:underline"
                      >
                        {vendor.website}
                      </a>
                    </div>
                  )}
                  
                  <div className="pt-2">
                    <Badge variant="secondary" className="bg-green-100 text-green-800">
                      Active Vendor
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredVendors.length === 0 && !isLoading && (
          <Card className="border border-slate-200">
            <CardContent className="p-12 text-center">
              <Building className="h-12 w-12 text-slate-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-slate-900 mb-2">No vendors found</h3>
              <p className="text-slate-600 mb-4">
                {searchQuery ? 'No vendors match your search criteria.' : 'Get started by adding your first vendor.'}
              </p>
              <Button onClick={handleAddVendor} className="bg-brand-600 hover:bg-brand-700">
                Add Vendor
              </Button>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  );
}
