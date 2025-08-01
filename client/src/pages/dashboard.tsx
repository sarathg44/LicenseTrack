import { useState } from "react";
import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";
import { Header } from "@/components/layout/header";
import { StatsCards } from "@/components/stats-cards";
import { FilterBar } from "@/components/filter-bar";
import { LicenseTable } from "@/components/license-table";
import { AddLicenseDialog } from "@/components/dialogs/add-license-dialog";
import { EditLicenseDialog } from "@/components/dialogs/edit-license-dialog";
import { LicenseDetailDialog } from "@/components/dialogs/license-detail-dialog";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import type { LicenseWithDetails } from "@shared/schema";

export default function Dashboard() {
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

  const renewLicenseMutation = useMutation({
    mutationFn: async (license: LicenseWithDetails) => {
      const newRenewalDate = new Date();
      newRenewalDate.setFullYear(newRenewalDate.getFullYear() + 1);
      
      return apiRequest(`/api/licenses/${license.id}`, "PUT", {
        ...license,
        renewalDate: newRenewalDate.toISOString(),
        status: "active",
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/licenses"] });
      queryClient.invalidateQueries({ queryKey: ["/api/dashboard/stats"] });
      toast({
        title: "License Renewed",
        description: "The license has been renewed for one year.",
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

  const handleRefresh = () => {
    queryClient.invalidateQueries({ queryKey: ['/api/licenses'] });
    queryClient.invalidateQueries({ queryKey: ['/api/dashboard/stats'] });
    toast({
      title: "Data Refreshed",
      description: "License data has been updated.",
    });
  };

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
    // AddLicenseDialog manages its own state through trigger
  };

  return (
    <div className="ml-64">
      <Header
        title="License Dashboard"
        subtitle="Monitor and manage your software licenses"
        onSearch={setSearchQuery}
        onAddNew={handleAddLicense}
      />
      
      <main className="p-6">
        <StatsCards />
        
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
      </main>

      {/* Dialogs */}
      <AddLicenseDialog />

      <LicenseDetailDialog
        license={selectedLicense}
        open={detailDialogOpen}
        onOpenChange={setDetailDialogOpen}
        onEdit={handleEditLicense}
        onRenew={handleRenewLicense}
      />

      <EditLicenseDialog
        license={editingLicense}
        open={editDialogOpen}
        onOpenChange={setEditDialogOpen}
      />
    </div>
  );
}
