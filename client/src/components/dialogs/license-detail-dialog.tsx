import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Building, 
  Calendar, 
  DollarSign, 
  Users, 
  Key, 
  FileText, 
  Tag,
  AlertCircle,
  CheckCircle,
  Clock,
  XCircle
} from "lucide-react";
import { formatDate, getExpiryStatus } from "@/lib/date-utils";
import { formatCurrency } from "@/lib/currency-utils";
import type { LicenseWithDetails } from "@shared/schema";

interface LicenseDetailDialogProps {
  license: LicenseWithDetails | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onEdit: (license: LicenseWithDetails) => void;
  onRenew: (license: LicenseWithDetails) => void;
}

export function LicenseDetailDialog({ 
  license, 
  open, 
  onOpenChange, 
  onEdit, 
  onRenew 
}: LicenseDetailDialogProps) {
  if (!license) return null;

  const expiryStatus = getExpiryStatus(license.renewalDate);
  
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'expiring':
        return <Clock className="h-4 w-4 text-amber-600" />;
      case 'expired':
        return <XCircle className="h-4 w-4 text-red-600" />;
      case 'cancelled':
        return <AlertCircle className="h-4 w-4 text-gray-600" />;
      default:
        return <CheckCircle className="h-4 w-4 text-green-600" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'expiring':
        return 'bg-amber-100 text-amber-800';
      case 'expired':
        return 'bg-red-100 text-red-800';
      case 'cancelled':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-green-100 text-green-800';
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            License Details
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Header with title and status */}
          <div>
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-slate-900 mb-2">
                  {license.title}
                </h3>
                <p className="text-slate-600 text-sm">
                  {license.description || "No description available"}
                </p>
              </div>
              <div className="flex items-center gap-2">
                {getStatusIcon(license.status)}
                <Badge className={getStatusColor(license.status)}>
                  {license.status.charAt(0).toUpperCase() + license.status.slice(1)}
                </Badge>
              </div>
            </div>
          </div>

          <Separator />

          {/* Key Information Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Building className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-900">Vendor</p>
                    <p className="text-sm text-slate-600">{license.vendor.name}</p>
                    {license.vendor.contactEmail && (
                      <p className="text-xs text-slate-500">{license.vendor.contactEmail}</p>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                    <Tag className="h-5 w-5 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-900">Category</p>
                    <p className="text-sm text-slate-600">{license.category.name}</p>
                    {license.category.description && (
                      <p className="text-xs text-slate-500">{license.category.description}</p>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                    <DollarSign className="h-5 w-5 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-900">Cost</p>
                    <p className="text-sm text-slate-600">
                      {formatCurrency(license.cost, license.currency)}
                      {license.billingCycle === 'monthly' && (
                        <span className="text-xs text-slate-500">/month</span>
                      )}
                    </p>
                    <p className="text-xs text-slate-500 capitalize">{license.billingCycle} billing</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    expiryStatus.status === 'expired' ? 'bg-red-100' :
                    expiryStatus.status === 'expiring' ? 'bg-amber-100' :
                    'bg-green-100'
                  }`}>
                    <Calendar className={`h-5 w-5 ${
                      expiryStatus.status === 'expired' ? 'text-red-600' :
                      expiryStatus.status === 'expiring' ? 'text-amber-600' :
                      'text-green-600'
                    }`} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-900">Renewal Date</p>
                    <p className="text-sm text-slate-600">{formatDate(license.renewalDate)}</p>
                    <p className={`text-xs ${expiryStatus.color}`}>
                      {expiryStatus.message}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Additional Details */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-slate-900">Additional Information</h4>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              {license.department && (
                <div>
                  <p className="font-medium text-slate-700">Department</p>
                  <p className="text-slate-600">{license.department}</p>
                </div>
              )}

              {license.licenseKey && (
                <div>
                  <p className="font-medium text-slate-700 flex items-center gap-1">
                    <Key className="h-3 w-3" />
                    License Key
                  </p>
                  <p className="text-slate-600 font-mono text-xs bg-slate-100 p-2 rounded">
                    {license.licenseKey}
                  </p>
                </div>
              )}

              {(license.maxUsers || license.currentUsers > 0) && (
                <div>
                  <p className="font-medium text-slate-700 flex items-center gap-1">
                    <Users className="h-3 w-3" />
                    User Limit
                  </p>
                  <p className="text-slate-600">
                    {license.currentUsers || 0} / {license.maxUsers || "Unlimited"} users
                  </p>
                </div>
              )}

              <div>
                <p className="font-medium text-slate-700">Auto Renewal</p>
                <p className="text-slate-600">
                  {license.autoRenewal === "true" ? "Enabled" : "Disabled"}
                </p>
              </div>

              <div>
                <p className="font-medium text-slate-700">Created</p>
                <p className="text-slate-600">{formatDate(license.createdAt)}</p>
              </div>

              <div>
                <p className="font-medium text-slate-700">Last Updated</p>
                <p className="text-slate-600">{formatDate(license.updatedAt)}</p>
              </div>
            </div>

            {license.notes && (
              <div>
                <p className="font-medium text-slate-700 mb-2">Notes</p>
                <div className="bg-slate-50 p-3 rounded-md">
                  <p className="text-sm text-slate-600">{license.notes}</p>
                </div>
              </div>
            )}
          </div>

          <Separator />

          {/* Action Buttons */}
          <div className="flex justify-end space-x-2">
            <Button
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Close
            </Button>
            <Button
              variant="outline"
              onClick={() => {
                onRenew(license);
                onOpenChange(false);
              }}
              className="text-green-600 hover:text-green-700"
            >
              Renew License
            </Button>
            <Button
              onClick={() => {
                onEdit(license);
                onOpenChange(false);
              }}
              className="bg-brand-600 hover:bg-brand-700"
            >
              Edit License
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}