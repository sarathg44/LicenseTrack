import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Eye, Edit, RotateCcw, Globe, Palette, PenTool, Briefcase, Shield, Mail } from "lucide-react";
import { formatDate, getExpiryStatus } from "@/lib/date-utils";
import { formatCurrency } from "@/lib/currency-utils";
import type { LicenseWithDetails } from "@shared/schema";

interface LicenseTableProps {
  licenses: LicenseWithDetails[];
  isLoading: boolean;
  onView: (license: LicenseWithDetails) => void;
  onEdit: (license: LicenseWithDetails) => void;
  onRenew: (license: LicenseWithDetails) => void;
}

const categoryIcons = {
  "AMC Renewal": Globe,
  "Subscription": Palette,
  "Professional Services": Briefcase,
  "Security": Shield,
  "License": PenTool,
};

const categoryColors = {
  "AMC Renewal": "bg-blue-100 text-blue-800",
  "Subscription": "bg-purple-100 text-purple-800",
  "Professional Services": "bg-orange-100 text-orange-800",
  "Security": "bg-green-100 text-green-800",
  "License": "bg-gray-100 text-gray-800",
};

function getVendorInitials(name: string): string {
  return name.split(' ').map(word => word[0]).join('').toUpperCase().slice(0, 2);
}

function getVendorColor(name: string): string {
  const colors = [
    "bg-green-100 text-green-600",
    "bg-blue-100 text-blue-600",
    "bg-purple-100 text-purple-600",
    "bg-orange-100 text-orange-600",
    "bg-pink-100 text-pink-600",
    "bg-indigo-100 text-indigo-600",
  ];
  
  const hash = name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  return colors[hash % colors.length];
}

export function LicenseTable({ 
  licenses, 
  isLoading, 
  onView, 
  onEdit, 
  onRenew 
}: LicenseTableProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  
  const totalPages = Math.ceil(licenses.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentLicenses = licenses.slice(startIndex, endIndex);

  if (isLoading) {
    return (
      <Card className="border border-slate-200 shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-slate-900">
            Software Licenses
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="animate-pulse">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="flex items-center space-x-4 py-4 border-b border-slate-200">
                <div className="w-10 h-10 bg-slate-200 rounded-lg"></div>
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-slate-200 rounded w-1/3"></div>
                  <div className="h-3 bg-slate-200 rounded w-1/4"></div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border border-slate-200 shadow-sm">
      <CardHeader className="px-6 py-4 border-b border-slate-200">
        <div>
          <CardTitle className="text-lg font-semibold text-slate-900">
            Software Licenses
          </CardTitle>
          <p className="text-sm text-slate-600 mt-1">
            Manage all your software licenses and renewals
          </p>
        </div>
      </CardHeader>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="text-left px-6 py-4 text-sm font-semibold text-slate-900">License</th>
              <th className="text-left px-6 py-4 text-sm font-semibold text-slate-900">Vendor</th>
              <th className="text-left px-6 py-4 text-sm font-semibold text-slate-900">Category</th>
              <th className="text-left px-6 py-4 text-sm font-semibold text-slate-900">Renewal Date</th>
              <th className="text-left px-6 py-4 text-sm font-semibold text-slate-900">Cost</th>
              <th className="text-left px-6 py-4 text-sm font-semibold text-slate-900">Status</th>
              <th className="text-left px-6 py-4 text-sm font-semibold text-slate-900">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {currentLicenses.map((license) => {
              const expiryStatus = getExpiryStatus(license.renewalDate);
              const CategoryIcon = categoryIcons[license.category.name as keyof typeof categoryIcons] || Globe;
              
              return (
                <tr key={license.id} className="hover:bg-slate-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
                        <CategoryIcon className="h-5 w-5 text-blue-600" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-slate-900 max-w-xs truncate">
                          {license.title}
                        </p>
                        <p className="text-xs text-slate-500">{license.description}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-3 ${getVendorColor(license.vendor.name)}`}>
                        <span className="text-xs font-medium">
                          {getVendorInitials(license.vendor.name)}
                        </span>
                      </div>
                      <span className="text-sm text-slate-900">{license.vendor.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <Badge 
                      variant="secondary"
                      className={categoryColors[license.category.name as keyof typeof categoryColors] || "bg-gray-100 text-gray-800"}
                    >
                      {license.category.name}
                    </Badge>
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <p className="text-sm text-slate-900">{formatDate(license.renewalDate)}</p>
                      <p className={`text-xs ${expiryStatus.color}`}>
                        {expiryStatus.message}
                      </p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm font-medium text-slate-900">
                      {formatCurrency(license.cost, license.currency)}
                      {license.billingCycle === 'monthly' && (
                        <span className="text-xs text-slate-500">/month</span>
                      )}
                    </p>
                  </td>
                  <td className="px-6 py-4">
                    <Badge 
                      variant={
                        expiryStatus.status === 'expired' ? 'destructive' :
                        expiryStatus.status === 'expiring' ? 'secondary' :
                        'default'
                      }
                      className={
                        expiryStatus.status === 'expired' ? 'bg-red-100 text-red-800' :
                        expiryStatus.status === 'expiring' ? 'bg-amber-100 text-amber-800' :
                        'bg-green-100 text-green-800'
                      }
                    >
                      {expiryStatus.status === 'expired' && '✕ '}
                      {expiryStatus.status === 'expiring' && '⚠ '}
                      {expiryStatus.status === 'active' && '✓ '}
                      {expiryStatus.status.charAt(0).toUpperCase() + expiryStatus.status.slice(1)}
                    </Badge>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onView(license)}
                        className="text-brand-600 hover:text-brand-700 h-8 w-8 p-0"
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onEdit(license)}
                        className="text-slate-600 hover:text-slate-700 h-8 w-8 p-0"
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onRenew(license)}
                        className="text-green-600 hover:text-green-700 h-8 w-8 p-0"
                      >
                        <RotateCcw className="h-4 w-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="px-6 py-4 border-t border-slate-200 flex items-center justify-between">
        <div className="text-sm text-slate-600">
          Showing <span className="font-medium">{startIndex + 1}</span> to{' '}
          <span className="font-medium">{Math.min(endIndex, licenses.length)}</span> of{' '}
          <span className="font-medium">{licenses.length}</span> results
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
          >
            Previous
          </Button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <Button
              key={page}
              variant={currentPage === page ? "default" : "outline"}
              size="sm"
              onClick={() => setCurrentPage(page)}
              className={currentPage === page ? "bg-brand-600 text-white" : ""}
            >
              {page}
            </Button>
          ))}
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
          >
            Next
          </Button>
        </div>
      </div>
    </Card>
  );
}
