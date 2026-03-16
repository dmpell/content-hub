"use client";

import { useState, useMemo } from "react";
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  flexRender,
  type ColumnDef,
  type SortingState,
} from "@tanstack/react-table";
import SparklineCell from "@/components/shared/SparklineCell";
import type { IndexCompany } from "@/lib/data";

interface RankingsTableProps {
  companies: IndexCompany[];
}

export default function RankingsTable({ companies }: RankingsTableProps) {
  const [sorting, setSorting] = useState<SortingState>([
    { id: "rank", desc: false },
  ]);
  const [globalFilter, setGlobalFilter] = useState("");

  const columns = useMemo<ColumnDef<IndexCompany>[]>(
    () => [
      {
        accessorKey: "rank",
        header: "#",
        size: 50,
        cell: (info) => (
          <span className="font-semibold text-text-tertiary">
            {info.getValue() as number}
          </span>
        ),
      },
      {
        accessorKey: "company",
        header: "Company",
        cell: (info) => (
          <span className="font-semibold text-text-primary">
            {info.getValue() as string}
          </span>
        ),
      },
      {
        accessorKey: "category",
        header: "Category",
        cell: (info) => (
          <span className="text-sm text-text-secondary">
            {info.getValue() as string}
          </span>
        ),
      },
      {
        accessorKey: "score",
        header: "Score",
        cell: (info) => (
          <span className="font-semibold tabular-nums">
            {(info.getValue() as number).toFixed(1)}
          </span>
        ),
      },
      {
        accessorKey: "mom",
        header: "MoM",
        cell: (info) => {
          const val = info.getValue() as number;
          return (
            <span
              className={`font-medium tabular-nums ${
                val >= 0 ? "text-positive" : "text-negative"
              }`}
            >
              {val >= 0 ? "+" : ""}
              {val.toFixed(1)}%
            </span>
          );
        },
      },
      {
        accessorKey: "ytd",
        header: "YTD",
        cell: (info) => {
          const val = info.getValue() as number;
          return (
            <span
              className={`font-medium tabular-nums ${
                val >= 0 ? "text-positive" : "text-negative"
              }`}
            >
              {val >= 0 ? "+" : ""}
              {val.toFixed(1)}%
            </span>
          );
        },
      },
      {
        accessorKey: "trend",
        header: "12M Trend",
        enableSorting: false,
        cell: (info) => <SparklineCell data={info.getValue() as number[]} />,
      },
    ],
    []
  );

  const table = useReactTable({
    data: companies,
    columns,
    state: { sorting, globalFilter },
    onSortingChange: setSorting,
    onGlobalFilterChange: setGlobalFilter,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
  });

  return (
    <section className="mx-auto max-w-7xl px-6 py-12">
      <div className="rounded-xl border border-border-default bg-surface-primary">
        <div className="flex flex-col gap-4 border-b border-border-default p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-text-primary">
              Company Rankings
            </h2>
            <p className="text-sm text-text-tertiary">
              {companies.length} companies tracked &middot; Sorted by index
              score
            </p>
          </div>
          <input
            type="text"
            placeholder="Search companies..."
            value={globalFilter}
            onChange={(e) => setGlobalFilter(e.target.value)}
            className="rounded-lg border border-border-default bg-surface-primary px-4 py-2 text-sm text-text-primary placeholder-text-tertiary outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary w-full sm:w-64"
          />
        </div>

        <div className="overflow-x-auto -mx-px">
          <table className="w-full min-w-[700px] text-left text-sm">
            <thead>
              {table.getHeaderGroups().map((hg) => (
                <tr key={hg.id} className="border-b border-border-light">
                  {hg.headers.map((header) => (
                    <th
                      key={header.id}
                      onClick={header.column.getToggleSortingHandler()}
                      className={`px-6 py-3 text-xs font-semibold uppercase tracking-wide text-text-tertiary ${
                        header.column.getCanSort()
                          ? "cursor-pointer select-none hover:text-text-primary"
                          : ""
                      }`}
                    >
                      <div className="flex items-center gap-1">
                        {flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                        {header.column.getIsSorted() === "asc" && (
                          <span className="text-brand-primary">&uarr;</span>
                        )}
                        {header.column.getIsSorted() === "desc" && (
                          <span className="text-brand-primary">&darr;</span>
                        )}
                      </div>
                    </th>
                  ))}
                </tr>
              ))}
            </thead>
            <tbody>
              {table.getRowModel().rows.map((row) => (
                <tr
                  key={row.id}
                  className="border-b border-border-light last:border-0 hover:bg-surface-secondary transition-colors"
                >
                  {row.getVisibleCells().map((cell) => (
                    <td key={cell.id} className="px-6 py-4">
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
