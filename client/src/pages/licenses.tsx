import { useState, useEffect } from "react";
import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { Header } from "@/components/layout/header";
import { FilterBar } from "@/components/filter-bar";
import { LicenseTable } from "@/components/license-table";
import { AddLicenseDialog } from "@/components/dialogs/add-license-dialog";
import { EditLicenseDialog } from "@/components/dialogs/edit-license-dialog";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { Plus } from "lucide-react";
import type { LicenseWithDetails } from "@shared/schema";

export default function Licenses() {
  const [statusFilter, setStatusFilter] = useState("");
  const [vendorFilter, setVendorFilter] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLicense, setSelectedLicense] = useState<LicenseWithDetails | null>(null);
  const [editingLicense, setEditingLicense] = useState<LicenseWithDetails | null>(null);
  const [detailDialogOpen, setDetailDialogOpen] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [, setLocation] = useLocation();

  // Check URL for status filter (for "Expiring Soon" navigation)
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const status = urlParams.get('status');
    if (status) {
      setStatusFilter(status);
    }
  }, []);

  // Build query params
  const queryParams = new URLSearchParams();
  if (statusFilter) queryParams.set('status', statusFilter);
  if (vendorFilter) queryParams.set('vendor', vendorFilter);
  if (categoryFilter) queryParams.set('category', categoryFilter);
  
  const queryString = queryParams.toString();
  const queryKey = queryString ? `/api/licenses?${queryString}` : '/api/licenses';

  const { data: licenses = [], isLoading } = useQuery<LicenseWithDetails[]>({
    queryKey: [queryKey],
  });

  // Filter by search query on the frontend
  const filteredLicenses = licenses.filter(license => {
    if (!searchQuery) return true;
    const query = searchQuery.toLowerCase();
    return (
      license.title.toLowerCase().includes(query) ||
      license.vendor.name.toLowerCase().includes(query) ||
      license.category.name.toLowerCase().includes(query)
    );
  });

  const handleExport = () => {
    // Create CSV data
    const csvData = filteredLicenses.map(license => ({
      Title: license.title,
      Vendor: license.vendor.name,
      Category: license.category.name,
      'Renewal Date': new Date(license.renewalDate).toLocaleDateString(),
      Cost: `${license.currency} ${license.cost}`,
      Status: license.status,
    }));

    // Convert to CSV string
    const csvString = [
      Object.keys(csvData[0]).join(','),
      ...csvData.map(row => Object.values(row).join(','))
    ].join('\n');

    // Create and download file
    const blob = new Blob([csvString], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `licenses-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);

    toast({
      title: "Export Complete",
      description: "License data has been exported to CSV file.",
    });
  };

  const handleRefresh = () => {
    queryClient.invalidateQueries({ queryKey: ['/api/licenses'] });
    toast({
      title: "Data Refreshed",
      description: "License data has been updated.",
    });
  };

  // Renew license mutation
  const renewLicenseMutation = useMutation({
    mutationFn: async (license: LicenseWithDetails) => {
      const renewalDate = new Date(license.renewalDate);
      renewalDate.setFullYear(renewalDate.getFullYear() + 1);
      
      return apiRequest(`/api/licenses/${license.id}`, "PUT", {
        ...license,
        renewalDate: renewalDate.toISOString().split('T')[0],
        status: 'active'
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/licenses'] });
      queryClient.invalidateQueries({ queryKey: ['/api/dashboard/stats'] });
      toast({
        title: "License Renewed",
        description: "License has been renewed for another year.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to renew license. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleViewLicense = (license: LicenseWithDetails) => {
    setSelectedLicense(license);
    setDetailDialogOpen(true);
  };

  const handleEditLicense = (license: LicenseWithDetails) => {
    setEditingLicense(license);
    setEditDialogOpen(true);
  };

  const handleRenewLicense = (license: LicenseWithDetails) => {
    renewLicenseMutation.mutate(license);
  };

  const handleAddLicense = () => {
    // This will be handled by the AddLicenseDialog trigger button
  };

  return (
    <div className="ml-64">
      <Header
        title="Software Licenses"
        subtitle="Manage all your software licenses and renewals"
        onSearch={setSearchQuery}
        showAddButton={false}
      />
      
      {/* Custom Add Button with Dialog */}
      <div className="px-6 py-2 bg-white border-b border-slate-200">
        <AddLicenseDialog>
          <Button className="bg-brand-600 hover:bg-brand-700">
            <Plus className="h-4 w-4 mr-2" />
            Add License
          </Button>
        </AddLicenseDialog>
      </div>
      
      <main className="p-6">
        <FilterBar
          onStatusFilter={setStatusFilter}
          onVendorFilter={setVendorFilter}
          onCategoryFilter={setCategoryFilter}
          onExport={handleExport}
          onRefresh={handleRefresh}
        />
        
        <LicenseTable
          licenses={filteredLicenses}
          isLoading={isLoading}
          onView={handleViewLicense}
          onEdit={handleEditLicense}
          onRenew={handleRenewLicense}
        />

        {/* Dialog Components */}

        {editingLicense && (
          <EditLicenseDialog
            license={editingLicense}
            open={editDialogOpen}
            onOpenChange={setEditDialogOpen}
          />
        )}
      </main>
    </div>
  );
}
