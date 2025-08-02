import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar, Download, FileText, TrendingUp, AlertTriangle, DollarSign, Clock, BarChart3 } from "lucide-react";
import type { LicenseWithDetails } from "@shared/schema";
import { formatCurrency } from "@/lib/currency-utils";

export default function Reports() {
  const [reportType, setReportType] = useState("overview");
  const [timeRange, setTimeRange] = useState("6months");

  const { data: licenses = [], isLoading } = useQuery<LicenseWithDetails[]>({
    queryKey: ["/api/licenses"],
  });

  // Calculate report data
  const today = new Date();
  const sixMonthsFromNow = new Date();
  sixMonthsFromNow.setMonth(today.getMonth() + 6);
  
  const expiringSoon = licenses.filter(license => {
    const renewalDate = new Date(license.renewalDate);
    return renewalDate <= sixMonthsFromNow && renewalDate > today;
  });

  const expired = licenses.filter(license => license.status === 'expired');
  
  const costByVendor = licenses.reduce((acc, license) => {
    const vendor = license.vendor.name;
    const cost = parseFloat(license.cost);
    const costInAED = license.currency === 'USD' ? cost * 3.67 : cost;
    
    if (!acc[vendor]) {
      acc[vendor] = { total: 0, count: 0 };
    }
    acc[vendor].total += costInAED;
    acc[vendor].count += 1;
    return acc;
  }, {} as Record<string, { total: number; count: number }>);

  const costByCategory = licenses.reduce((acc, license) => {
    const category = license.category.name;
    const cost = parseFloat(license.cost);
    const costInAED = license.currency === 'USD' ? cost * 3.67 : cost;
    
    if (!acc[category]) {
      acc[category] = { total: 0, count: 0 };
    }
    acc[category].total += costInAED;
    acc[category].count += 1;
    return acc;
  }, {} as Record<string, { total: number; count: number }>);

  const totalAnnualCost = licenses.reduce((sum, license) => {
    const cost = parseFloat(license.cost);
    const costInAED = license.currency === 'USD' ? cost * 3.67 : cost;
    return sum + costInAED;
  }, 0);

  const handleExportReport = () => {
    let exportData: Record<string, any>[] = [];
    
    if (reportType === "overview") {
      exportData = licenses.map(license => ({
        Title: license.title,
        Vendor: license.vendor.name,
        Category: license.category.name,
        'Renewal Date': new Date(license.renewalDate).toLocaleDateString(),
        'Cost (AED)': formatCurrency(
          license.currency === 'USD' ? parseFloat(license.cost) * 3.67 : parseFloat(license.cost),
          'AED'
        ),
        Status: license.status,
        'Days Until Renewal': Math.ceil((new Date(license.renewalDate).getTime() - today.getTime()) / (1000 * 60 * 60 * 24))
      }));
    } else if (reportType === "expiring") {
      exportData = expiringSoon.map(license => ({
        Title: license.title,
        Vendor: license.vendor.name,
        'Renewal Date': new Date(license.renewalDate).toLocaleDateString(),
        'Days Until Renewal': Math.ceil((new Date(license.renewalDate).getTime() - today.getTime()) / (1000 * 60 * 60 * 24)),
        'Cost (AED)': formatCurrency(
          license.currency === 'USD' ? parseFloat(license.cost) * 3.67 : parseFloat(license.cost),
          'AED'
        )
      }));
    }

    const csvString = [
      Object.keys(exportData[0] || {}).join(','),
      ...exportData.map(row => Object.values(row).join(','))
    ].join('\n');

    const blob = new Blob([csvString], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${reportType}-report-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  if (isLoading) {
    return (
      <div className="ml-64 p-6">
        <div className="space-y-6">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Reports</h1>
            <p className="text-slate-600">Generate and export license reports</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <Card key={i} className="animate-pulse">
                <CardHeader>
                  <div className="h-6 bg-slate-200 rounded w-3/4"></div>
                  <div className="h-4 bg-slate-200 rounded w-1/2"></div>
                </CardHeader>
                <CardContent>
                  <div className="h-8 bg-slate-200 rounded"></div>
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
            <h1 className="text-2xl font-bold text-slate-900">Reports</h1>
            <p className="text-slate-600">Generate comprehensive license and cost reports</p>
          </div>
          <div className="flex space-x-3">
            <Select value={reportType} onValueChange={setReportType}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Select report type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="overview">License Overview</SelectItem>
                <SelectItem value="expiring">Expiring Licenses</SelectItem>
                <SelectItem value="costs">Cost Analysis</SelectItem>
                <SelectItem value="vendors">Vendor Analysis</SelectItem>
              </SelectContent>
            </Select>
            <Button onClick={handleExportReport} className="bg-brand-600 hover:bg-brand-700">
              <Download className="h-4 w-4 mr-2" />
              Export Report
            </Button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Licenses</CardTitle>
              <FileText className="h-4 w-4 text-slate-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{licenses.length}</div>
              <p className="text-xs text-slate-600">Active software licenses</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Expiring Soon</CardTitle>
              <AlertTriangle className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600">{expiringSoon.length}</div>
              <p className="text-xs text-slate-600">Within 6 months</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Annual Cost</CardTitle>
              <DollarSign className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatCurrency(totalAnnualCost, 'AED')}</div>
              <p className="text-xs text-slate-600">Total yearly spending</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Expired</CardTitle>
              <Clock className="h-4 w-4 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">{expired.length}</div>
              <p className="text-xs text-slate-600">Requires attention</p>
            </CardContent>
          </Card>
        </div>

        {/* Report Content */}
        {reportType === "overview" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <BarChart3 className="h-5 w-5 mr-2" />
                  Cost by Vendor
                </CardTitle>
                <CardDescription>Annual spending breakdown by vendor</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {Object.entries(costByVendor)
                    .sort(([,a], [,b]) => b.total - a.total)
                    .slice(0, 5)
                    .map(([vendor, data]) => (
                      <div key={vendor} className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <div className="font-medium">{vendor}</div>
                          <Badge variant="secondary">{data.count} licenses</Badge>
                        </div>
                        <div className="font-bold">{formatCurrency(data.total, 'AED')}</div>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Cost by Category</CardTitle>
                <CardDescription>Annual spending breakdown by category</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {Object.entries(costByCategory)
                    .sort(([,a], [,b]) => b.total - a.total)
                    .slice(0, 5)
                    .map(([category, data]) => (
                      <div key={category} className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <div className="font-medium">{category}</div>
                          <Badge variant="secondary">{data.count} licenses</Badge>
                        </div>
                        <div className="font-bold">{formatCurrency(data.total, 'AED')}</div>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {reportType === "expiring" && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <AlertTriangle className="h-5 w-5 mr-2 text-orange-600" />
                Licenses Expiring Soon
              </CardTitle>
              <CardDescription>
                Licenses expiring within the next 6 months
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {expiringSoon.length === 0 ? (
                  <p className="text-slate-500 text-center py-8">
                    No licenses expiring in the next 6 months
                  </p>
                ) : (
                  expiringSoon.map((license) => {
                    const daysUntilRenewal = Math.ceil(
                      (new Date(license.renewalDate).getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
                    );
                    return (
                      <div key={license.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <div className="font-medium">{license.title}</div>
                          <div className="text-sm text-slate-600">
                            {license.vendor.name} • {license.category.name}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-medium">
                            {new Date(license.renewalDate).toLocaleDateString()}
                          </div>
                          <Badge 
                            variant={daysUntilRenewal <= 30 ? "destructive" : "secondary"}
                          >
                            {daysUntilRenewal} days
                          </Badge>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}