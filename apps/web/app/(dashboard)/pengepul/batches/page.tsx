"use client";

import React from "react";
import { useQuery } from "@tanstack/react-query";
import { Loader2, AlertCircle } from "lucide-react";
import { AppShell, StatusBadge, formatRp } from "@/components/app-shell";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { pengepulService } from "@/lib/api";

// --- Tipe Data ---
type Batch = {
  id: string;
  createdAt: string;
  totalLiter: number;
  jumlahPenyetor: number;
  grade?: string;
  estimatedValue: number;
  status: string;
};

// --- Fungsi Fetcher API ---
const fetchBatches = async (): Promise<Batch[]> => {
  return pengepulService.getBatches();
};

export default function BatchesPage() {
  // 1. Integrasi React Query
  const { data: batches = [], isLoading, isError } = useQuery({
    queryKey: ["pengepul-batches"],
    queryFn: fetchBatches,
    retry: false,
  });

  // 2. Tampilan Loading
  if (isLoading) {
    return (
      <AppShell title="Riwayat Batch" subtitle="Pengiriman ke stakeholder.">
        <div className="flex justify-center items-center py-20 text-muted-foreground gap-2">
          <Loader2 className="animate-spin" /> Memuat data batch...
        </div>
      </AppShell>
    );
  }

  // 3. Tampilan Error
  if (isError) {
    return (
      <AppShell title="Riwayat Batch" subtitle="Pengiriman ke stakeholder.">
        <div className="p-4 bg-red-50 text-red-600 rounded-lg flex items-center gap-2 border border-red-200">
          <AlertCircle size={20} /> Gagal memuat data riwayat. Silakan coba lagi.
        </div>
      </AppShell>
    );
  }

  // 4. Tampilan Utama
  return (
    <AppShell title="Riwayat Batch" subtitle="Pengiriman ke stakeholder.">
      <div className="rounded-xl border bg-card overflow-hidden shadow-[var(--shadow-soft)]">
        <Table className="min-w-[720px] text-sm">
          <TableHeader>
            <tr className="bg-muted/50 text-xs uppercase tracking-wider text-muted-foreground">
              <TableHead className="text-left whitespace-nowrap">Batch ID</TableHead>
              <TableHead className="text-left whitespace-nowrap">Tanggal</TableHead>
              <TableHead className="text-left whitespace-nowrap">Liter</TableHead>
              <TableHead className="text-left whitespace-nowrap">Penyetor</TableHead>
              <TableHead className="text-left whitespace-nowrap">Grade</TableHead>
              <TableHead className="text-left whitespace-nowrap">Nilai</TableHead>
              <TableHead className="text-left whitespace-nowrap">Status</TableHead>
            </tr>
          </TableHeader>
          <TableBody>
            {batches.length === 0 ? (
              <tr>
                <td colSpan={7} className="text-center py-8 text-muted-foreground">
                  Belum ada riwayat batch.
                </td>
              </tr>
            ) : (
              batches.map((b) => (
                <TableRow key={b.id} className="border-t hover:bg-muted/30">
                  <TableCell className="font-medium whitespace-nowrap">{b.id}</TableCell>
                  <TableCell className="text-muted-foreground whitespace-nowrap">{b.createdAt}</TableCell>
                  <TableCell className="whitespace-nowrap">{b.totalLiter} L</TableCell>
                  <TableCell className="whitespace-nowrap">{b.jumlahPenyetor}</TableCell>
                  <TableCell className="whitespace-nowrap">
                    {b.grade ? (
                      <span className="inline-flex h-6 items-center justify-center rounded-md bg-accent/10 text-accent text-xs font-semibold px-2">
                        {b.grade}
                      </span>
                    ) : (
                      "—"
                    )}
                  </TableCell>
                  <TableCell className="whitespace-nowrap">{formatRp(b.estimatedValue)}</TableCell>
                  <TableCell className="whitespace-nowrap">
                    <StatusBadge status={b.status} />
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>

      </div>
    </AppShell>
  );
}
