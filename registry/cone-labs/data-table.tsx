"use client";

import * as React from "react";
import {
	flexRender,
	getCoreRowModel,
	getFilteredRowModel,
	getSortedRowModel,
	useReactTable,
} from "@tanstack/react-table";
import type {
	ColumnDef,
	ColumnFiltersState,
	RowSelectionState,
	SortingState,
	TableOptions,
	VisibilityState,
} from "@tanstack/react-table";

import { Button } from "@/registry/cone-labs/button";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/registry/cone-labs/table";

interface DataTableProps<TData, TValue> extends Omit<
	Partial<TableOptions<TData>>,
	"data" | "columns" | "getCoreRowModel"
> {
	columns: Array<ColumnDef<TData, TValue>>;
	data: Array<TData>;
	getCoreRowModel?: TableOptions<TData>["getCoreRowModel"];
}

function DataTable<TData, TValue>({
	columns = [],
	data = [],
	getCoreRowModel: customGetCoreRowModel,
	...props
}: DataTableProps<TData, TValue>) {
	// useReactTable returns a mutable table object that React Compiler must not memoise, so this component opts out.
	"use no memo";

	const [sorting, setSorting] = React.useState<SortingState>([]);
	const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([]);
	const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>({});
	const [rowSelection, setRowSelection] = React.useState<RowSelectionState>({});

	// The incompatible-library warning is exactly what "use no memo" above answers; there is no code change left.
	// eslint-disable-next-line react-hooks/incompatible-library
	const table = useReactTable({
		data,
		columns,
		onSortingChange: setSorting,
		onColumnFiltersChange: setColumnFilters,
		getCoreRowModel: customGetCoreRowModel ?? getCoreRowModel(),
		getSortedRowModel: getSortedRowModel(),
		getFilteredRowModel: getFilteredRowModel(),
		onColumnVisibilityChange: setColumnVisibility,
		onRowSelectionChange: setRowSelection,
		state: {
			sorting,
			columnFilters,
			columnVisibility,
			rowSelection,
		},
		...props,
	});

	return (
		<div className="w-full">
			<div className="overflow-hidden rounded-md border">
				<Table>
					<TableHeader>
						{table.getHeaderGroups().map((headerGroup) => (
							<TableRow key={headerGroup.id}>
								{headerGroup.headers.map((header) => {
									const sorted = header.column.getIsSorted();
									return (
										<TableHead
											key={header.id}
											colSpan={header.colSpan > 1 ? header.colSpan : undefined}
											aria-sort={
												sorted === "asc"
													? "ascending"
													: sorted === "desc"
														? "descending"
														: header.column.getCanSort()
															? "none"
															: undefined
											}
										>
											{header.isPlaceholder
												? null
												: flexRender(header.column.columnDef.header, header.getContext())}
										</TableHead>
									);
								})}
							</TableRow>
						))}
					</TableHeader>
					<TableBody>
						{table.getRowModel().rows?.length ? (
							table.getRowModel().rows.map((row) => (
								<TableRow key={row.id} data-state={row.getIsSelected() && "selected"}>
									{row.getVisibleCells().map((cell) => (
										<TableCell key={cell.id}>
											{flexRender(cell.column.columnDef.cell, cell.getContext())}
										</TableCell>
									))}
								</TableRow>
							))
						) : (
							<TableRow>
								<TableCell
									colSpan={table.getVisibleLeafColumns().length}
									className="h-24 text-center"
								>
									{table.getState().columnFilters.length > 0 ? (
										<div className="flex flex-col items-center gap-2">
											<span>No rows match these filters</span>
											<Button
												variant="outline"
												size="sm"
												onClick={() => table.resetColumnFilters()}
											>
												Clear filters
											</Button>
										</div>
									) : (
										"No results"
									)}
								</TableCell>
							</TableRow>
						)}
					</TableBody>
				</Table>
			</div>
		</div>
	);
}

DataTable.displayName = "DataTable";

export { DataTable };
