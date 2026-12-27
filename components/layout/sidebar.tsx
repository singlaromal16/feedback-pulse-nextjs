
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  MessageSquare,
  PlusCircle,
  Upload,
  Link as LinkIcon,
  BrainCircuit,
  BarChart3,
  Lightbulb,
  Settings,
  PanelLeftClose,
} from "lucide-react";

const navigation = [
  {
    title: "OVERVIEW",
    items: [
      { label: "Dashboard", href: "/", icon: LayoutDashboard },
    ],
  },
  {
    title: "FEEDBACK MANAGEMENT",
    items: [
      { label: "All Feedback", href: "/feedback", icon: MessageSquare },
      { label: "Add Feedback", href: "/feedback/add", icon: PlusCircle },
      { label: "Import CSV", href: "/import", icon: Upload },
      { label: "Collection Link", href: "/collection", icon: LinkIcon },
    ],
  },
  {
    title: "INTELLIGENCE",
    items: [
      { label: "AI Analysis", href: "/analysis", icon: BrainCircuit },
      { label: "Analytics", href: "/analytics", icon: BarChart3 },
      { label: "AI Recommendations", href: "/recommendations", icon: Lightbulb },
    ],
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex w-64 shrink-0 flex-col border-r border-slate-200 bg-white">
      <div className="flex h-20 items-center gap-3 border-b border-slate-100 px-6">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white">
          <BrainCircuit size={23} />
        </div>
        <div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900">
            Feedlytic
          </h1>
          <p className="text-xs text-slate-500">Customer Intelligence</p>
        </div>
      </div>

      <nav className="flex-1 space-y-7 overflow-y-auto px-4 py-7">
        {navigation.map((section) => (
          <div key={section.title}>
            <p className="mb-3 px-3 text-[10px] font-bold tracking-[0.14em] text-slate-400">
              {section.title}
            </p>

            <div className="space-y-1">
              {section.items.map((item) => {
                const Icon = item.icon;
                const active = pathname === item.href;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                      active
                        ? "bg-indigo-50 text-indigo-700"
                        : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                    }`}
                  >
                    <Icon size={18} />
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="border-t border-slate-100 p-4">
        <Link
          href="/settings"
          className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-600 hover:bg-slate-50"
        >
          <Settings size={18} />
          Settings
        </Link>

        <div className="mt-4 flex items-center gap-3 rounded-xl bg-slate-50 p-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-700">
            RS
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-slate-800">
              Workspace Admin
            </p>
            <p className="text-xs text-slate-500">Free Plan</p>
          </div>
          <PanelLeftClose size={16} className="ml-auto text-slate-400" />
        </div>
      </div>
    </aside>
  );
}
