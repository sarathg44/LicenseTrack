import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { 
  Shield, 
  LayoutDashboard, 
  List, 
  AlertTriangle, 
  Building, 
  Tags, 
  BarChart3, 
  Settings,
  User
} from "lucide-react";

const navigation = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "All Licenses", href: "/licenses", icon: List },
  { name: "Expiring Soon", href: "/licenses?status=expiring", icon: AlertTriangle },
  { name: "Vendors", href: "/vendors", icon: Building },
  { name: "Categories", href: "/categories", icon: Tags },
  { name: "Reports", href: "/reports", icon: BarChart3 },
  { name: "Settings", href: "/settings", icon: Settings },
];

export function Sidebar() {
  const [location] = useLocation();

  return (
    <div className="fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-xl border-r border-slate-200">
      {/* Header */}
      <div className="flex items-center px-6 py-6 border-b border-slate-200">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-brand-500 to-brand-700 rounded-lg flex items-center justify-center">
            <Shield className="text-white h-5 w-5" />
          </div>
          <div>
            <h1 className="text-lg font-semibold text-slate-900">License Manager</h1>
            <p className="text-xs text-slate-500">Software Tracking</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="px-4 py-6 space-y-2">
        {navigation.map((item) => {
          const isActive = location === item.href || 
            (item.href !== "/" && location.startsWith(item.href));
          
          return (
            <Link key={item.name} href={item.href}>
              <div className={cn(
                "flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors cursor-pointer",
                isActive
                  ? "bg-brand-50 text-brand-700"
                  : "text-slate-600 hover:bg-slate-100"
              )}>
                <item.icon className="w-5 h-5 mr-3" />
                {item.name}
              </div>
            </Link>
          );
        })}
      </nav>

      {/* User Profile */}
      <div className="absolute bottom-6 left-4 right-4">
        <div className="flex items-center p-3 bg-slate-100 rounded-lg">
          <div className="w-8 h-8 bg-brand-500 rounded-full flex items-center justify-center">
            <User className="text-white h-4 w-4" />
          </div>
          <div className="ml-3 flex-1 min-w-0">
            <p className="text-sm font-medium text-slate-900">Admin User</p>
            <p className="text-xs text-slate-500">License Manager</p>
          </div>
        </div>
      </div>
    </div>
  );
}
