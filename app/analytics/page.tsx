"use client";

import React, { useEffect, useState } from "react";
import { fetchApi } from "@/lib/api";
import { Activity, RefreshCw, Server, Users, Store, AlertCircle } from "lucide-react";

interface PipelineHealthData {
  pipeline: {
    redisConnected: boolean;
    waiting: number;
    active: number;
    failed: number;
    dlqCount: number;
    totalEvents24h: number;
    botEvents24h: number;
  };
  acquisitionTotals: {
    visitors: number;
    signupsStarted: number;
    signupsCompleted: number;
    storesCreated: number;
    storesPublished: number;
    subscriptionsStarted: number;
  };
  recentEvents: Array<{
    eventId: string;
    contextType: string;
    eventName: string;
    storeId: string | null;
    isBot: boolean;
    occurredAt: string;
    receivedAt: string;
  }>;
}

interface AcquisitionData {
  funnel: {
    visitors: number;
    signupsStarted: number;
    signupsCompleted: number;
    storesCreated: number;
    storesPublished: number;
    subscriptionsStarted: number;
    visitorToSignupRate: number;
    storePublicationRate: number;
  };
  channels: Array<{ channel: string; sessions: number }>;
}

export default function MasterAdminAnalyticsPage() {
  const [data, setData] = useState<PipelineHealthData | null>(null);
  const [acquisition, setAcquisition] = useState<AcquisitionData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadHealth = async () => {
    setLoading(true);
    setError(null);
    try {
      const [pipeRes, acqRes] = await Promise.all([
        fetchApi<PipelineHealthData>("/analytics/admin/pipeline"),
        fetchApi<AcquisitionData>("/analytics/admin/acquisition"),
      ]);
      setData(pipeRes);
      setAcquisition(acqRes);
    } catch (err: any) {
      setError(err?.message || "Failed to load pipeline health");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadHealth();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Event Pipeline &amp; Acquisition</h1>
          <p className="text-sm text-slate-400">
            BullMQ ingestion health, 24h event volume, and platform acquisition funnel
          </p>
        </div>
        <button
          type="button"
          onClick={() => void loadHealth()}
          disabled={loading}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-medium text-slate-200 hover:bg-slate-800"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
          Refresh
        </button>
      </div>

      {error && (
        <div className="rounded-xl border border-rose-800 bg-rose-950/40 p-4 text-sm text-rose-300 flex items-center gap-2">
          <AlertCircle className="h-4 w-4 shrink-0" />
          {error}
        </div>
      )}

      {/* Pipeline Health Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Redis / BullMQ</span>
            <Server className="h-4 w-4 text-indigo-400" />
          </div>
          <p className="mt-2 text-lg font-bold text-white">
            {data?.pipeline.redisConnected ? "Connected" : "Direct Fallback"}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            Waiting: {data?.pipeline.waiting ?? 0} • Active: {data?.pipeline.active ?? 0}
          </p>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Events (24h)</span>
            <Activity className="h-4 w-4 text-emerald-400" />
          </div>
          <p className="mt-2 text-2xl font-bold text-white">{data?.pipeline.totalEvents24h ?? 0}</p>
          <p className="mt-1 text-xs text-slate-400">
            Bot events filtered: {data?.pipeline.botEvents24h ?? 0}
          </p>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Platform Signups (30d)</span>
            <Users className="h-4 w-4 text-amber-400" />
          </div>
          <p className="mt-2 text-2xl font-bold text-white">
            {data?.acquisitionTotals.signupsCompleted ?? 0}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            Started: {data?.acquisitionTotals.signupsStarted ?? 0} • Visitors:{" "}
            {data?.acquisitionTotals.visitors ?? 0}
          </p>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Stores Created (30d)</span>
            <Store className="h-4 w-4 text-cyan-400" />
          </div>
          <p className="mt-2 text-2xl font-bold text-white">
            {data?.acquisitionTotals.storesCreated ?? 0}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            DLQ / Failed: {(data?.pipeline.dlqCount ?? 0) + (data?.pipeline.failed ?? 0)}
          </p>
        </div>
      </div>

      {/* Platform Acquisition Funnel */}
      {acquisition && (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-5">
            <h2 className="text-sm font-semibold text-white">Platform Acquisition Funnel (30d)</h2>
            <div className="mt-3 space-y-2 text-xs text-slate-300">
              <div className="flex justify-between"><span>Marketing Visitors</span><span className="font-bold text-white">{acquisition.funnel.visitors}</span></div>
              <div className="flex justify-between"><span>Signups Started</span><span className="font-bold text-white">{acquisition.funnel.signupsStarted}</span></div>
              <div className="flex justify-between"><span>Signups Completed ({acquisition.funnel.visitorToSignupRate}%)</span><span className="font-bold text-white">{acquisition.funnel.signupsCompleted}</span></div>
              <div className="flex justify-between"><span>Stores Created</span><span className="font-bold text-white">{acquisition.funnel.storesCreated}</span></div>
              <div className="flex justify-between"><span>Stores Published ({acquisition.funnel.storePublicationRate}%)</span><span className="font-bold text-emerald-400">{acquisition.funnel.storesPublished}</span></div>
              <div className="flex justify-between"><span>Paid Subscriptions</span><span className="font-bold text-indigo-400">{acquisition.funnel.subscriptionsStarted}</span></div>
            </div>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-5">
            <h2 className="text-sm font-semibold text-white">Acquisition Channels (30d)</h2>
            <div className="mt-3 space-y-2 text-xs text-slate-300">
              {acquisition.channels.length === 0 ? (
                <p className="text-slate-500">No attributed platform sessions yet.</p>
              ) : (
                acquisition.channels.slice(0, 6).map((c) => (
                  <div key={c.channel} className="flex justify-between">
                    <span>{c.channel}</span>
                    <span className="font-bold text-white">{c.sessions} sessions</span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* Recent Events Stream */}
      <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-5">
        <h2 className="text-sm font-semibold text-white">Recent Ingested Events</h2>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400">
                <th className="py-2 font-medium">Event</th>
                <th className="py-2 font-medium">Context</th>
                <th className="py-2 font-medium">Store ID</th>
                <th className="py-2 font-medium">Bot</th>
                <th className="py-2 font-medium">Received</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70">
              {(data?.recentEvents || []).map((ev) => (
                <tr key={ev.eventId}>
                  <td className="py-2 font-mono text-indigo-300">{ev.eventName}</td>
                  <td className="py-2 text-slate-300">{ev.contextType}</td>
                  <td className="py-2 text-slate-400 font-mono">{ev.storeId || "—"}</td>
                  <td className="py-2 text-slate-400">{ev.isBot ? "Yes" : "No"}</td>
                  <td className="py-2 text-slate-400">
                    {new Date(ev.receivedAt).toLocaleString()}
                  </td>
                </tr>
              ))}
              {(!data?.recentEvents || data.recentEvents.length === 0) && (
                <tr>
                  <td colSpan={5} className="py-4 text-center text-slate-500">
                    No events ingested yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
