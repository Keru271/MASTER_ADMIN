"use client";

import React from "react";
import { GitBranch, CheckCircle2, ArrowRightLeft } from "lucide-react";

export default function MasterMigrationsPage() {
  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
          <GitBranch className="w-6 h-6 text-indigo-600" />
          Tenant Migrations Oversight
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Platform-wide governance for Shopify, WooCommerce, Wix, and CSV merchant migrations into miordr.
        </p>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
        <h2 className="font-semibold text-slate-900 flex items-center gap-2">
          <ArrowRightLeft className="w-4 h-4 text-indigo-600" />
          Active Migration Connectors & Safety Controls
        </h2>
        <ul className="text-sm text-slate-600 space-y-2">
          <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Idempotent batch execution via <code className="bg-slate-100 px-1.5 py-0.5 rounded text-xs">MigrationRecord</code></li>
          <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Historical orders tagged <code className="bg-slate-100 px-1.5 py-0.5 rounded text-xs">isImported: true</code> (zero inventory decrement)</li>
          <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Automated 301/302 URL redirect mapping &amp; full JSON/CSV export</li>
        </ul>
      </div>
    </div>
  );
}
