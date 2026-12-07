"use client";

import React from "react";
import { Building2, ShieldCheck, Tag } from "lucide-react";

export default function MasterB2BPage() {
  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
          <Building2 className="w-6 h-6 text-indigo-600" />
          B2B & Wholesale Governance
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Manage platform-level B2B enablement, Business-tier feature gating, company approvals, and Net payment terms controls.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-2">
          <div className="font-semibold text-slate-900 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            Plan &amp; Role Enforcement
          </div>
          <p className="text-sm text-slate-600">
            B2B capabilities are gated by <code className="bg-slate-100 px-1 rounded text-xs">Store.b2bEnabled</code> and the Business plan, with granular <code className="bg-slate-100 px-1 rounded text-xs">B2B_BUYER</code> and <code className="bg-slate-100 px-1 rounded text-xs">B2B_APPROVER</code> RBAC roles.
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-2">
          <div className="font-semibold text-slate-900 flex items-center gap-2">
            <Tag className="w-4 h-4 text-indigo-600" />
            Price Lists &amp; Purchase Orders
          </div>
          <p className="text-sm text-slate-600">
            Supports company-specific price lists, quantity breaks, MOQ rules, quote-to-order conversion, and credit-limit checks for Net terms.
          </p>
        </div>
      </div>
    </div>
  );
}
