import { useState, useEffect } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { Header } from "@/components/layout/header";
import { FilterBar } from "@/components/filter-bar";
import { LicenseTable } from "@/components/license-table";
import { useToast } from "@/hooks/use-toast";
import type { LicenseWithDetails } from "@shared/schema";

export default function Licenses() {
  const [statusFilter, setStatusFilter] = useState("");
  const [vendorFilter, setVendorFilter] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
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

  const handleViewLicense = (license: LicenseWithDetails) => {
    toast({
      title: "View License",
      description: `Viewing details for ${license.title}`,
    });
  };

  const handleEditLicense = (license: LicenseWithDetails) => {
    toast({
      title: "Edit License",
      description: `Editing ${license.title}`,
    });
  };

  const handleRenewLicense = (license: LicenseWithDetails) => {
    toast({
      title: "Renew License",
      description: `Initiating renewal for ${license.title}`,
    });
  };

  const handleAddLicense = () => {
    toast({
      title: "Add License",
      description: "Opening license creation form",
    });
  };

  return (
    <div className="ml-64">
      <Header
        title="Software Licenses"
        subtitle="Manage all your software licenses and renewals"
        onSearch={setSearchQuery}
        onAddNew={handleAddLicense}
      />
      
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
      </main>
    </div>
  );
}
