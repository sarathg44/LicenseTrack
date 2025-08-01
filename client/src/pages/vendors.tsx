import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Mail, Phone, Globe, Building, MapPin, Calendar, Edit, Trash2, Plus } from "lucide-react";
import { AddVendorDialog } from "@/components/dialogs/add-vendor-dialog";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import type { Vendor } from "@shared/schema";

export default function Vendors() {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: vendors = [], isLoading } = useQuery<Vendor[]>({
    queryKey: ["/api/vendors"],
  });

  const deleteVendorMutation = useMutation({
    mutationFn: async (vendorId: string) => {
      return apiRequest(`/api/vendors/${vendorId}`, "DELETE");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/vendors"] });
      toast({
        title: "Vendor Deleted",
        description: "The vendor has been successfully deleted.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to delete vendor. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleDeleteVendor = (vendor: Vendor) => {
    if (confirm(`Are you sure you want to delete "${vendor.name}"? This action cannot be undone.`)) {
      deleteVendorMutation.mutate(vendor.id);
    }
  };

  if (isLoading) {
    return (
      <div className="ml-64 p-6">
        <div className="space-y-6">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Vendors</h1>
            <p className="text-slate-600">Manage your software vendors</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <Card key={i} className="animate-pulse">
                <CardHeader>
                  <div className="h-6 bg-slate-200 rounded w-3/4"></div>
                  <div className="h-4 bg-slate-200 rounded w-1/2"></div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="h-4 bg-slate-200 rounded"></div>
                    <div className="h-4 bg-slate-200 rounded w-2/3"></div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="ml-64 p-6">
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Vendors</h1>
            <p className="text-slate-600">Manage your software vendors and contact information</p>
          </div>
          <AddVendorDialog>
            <Button className="bg-brand-600 hover:bg-brand-700">
              <Plus className="h-4 w-4 mr-2" />
              Add Vendor
            </Button>
          </AddVendorDialog>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {vendors.map((vendor) => (
            <Card key={vendor.id} className="hover:shadow-lg transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-brand-100 rounded-lg flex items-center justify-center">
                      <Building className="h-6 w-6 text-brand-600" />
                    </div>
                    <div>
                      <CardTitle className="text-lg text-slate-900">{vendor.name}</CardTitle>
                    </div>
                  </div>
                  <div className="flex space-x-1">
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="h-8 w-8 p-0 text-red-600 hover:text-red-700"
                      onClick={() => handleDeleteVendor(vendor)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {vendor.contactEmail && (
                  <div className="flex items-center space-x-2 text-sm text-slate-600">
                    <Mail className="h-4 w-4" />
                    <a href={`mailto:${vendor.contactEmail}`} className="hover:text-brand-600">
                      {vendor.contactEmail}
                    </a>
                  </div>
                )}
                
                {vendor.contactPhone && (
                  <div className="flex items-center space-x-2 text-sm text-slate-600">
                    <Phone className="h-4 w-4" />
                    <a href={`tel:${vendor.contactPhone}`} className="hover:text-brand-600">
                      {vendor.contactPhone}
                    </a>
                  </div>
                )}
                
                {vendor.website && (
                  <div className="flex items-center space-x-2 text-sm text-slate-600">
                    <Globe className="h-4 w-4" />
                    <a 
                      href={vendor.website} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="hover:text-brand-600 truncate"
                    >
                      {vendor.website.replace(/^https?:\/\//, '')}
                    </a>
                  </div>
                )}

                <div className="flex items-center space-x-2 text-sm text-slate-500">
                  <Calendar className="h-4 w-4" />
                  <span>Added {new Date(vendor.createdAt).toLocaleDateString()}</span>
                </div>

                <div className="flex space-x-2 pt-2">
                  <Button variant="outline" size="sm" className="flex-1">
                    View Licenses
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {vendors.length === 0 && (
          <Card>
            <CardContent className="flex items-center justify-center h-32">
              <p className="text-slate-500">No vendors found. Add your first vendor to get started.</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}