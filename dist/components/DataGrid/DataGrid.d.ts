import { ReactNode } from 'react';
import { GridAggregate, GridColumn, GridRange, GridSelectionMode } from './grid';
export type PagerPosition = 'Top' | 'Bottom' | 'TopAndBottom';
export interface DataGridProps<TItem = unknown> {
    columns: readonly GridColumn<TItem>[];
    rows: readonly TItem[];
    rowKey: (row: TItem) => string | number;
    allowSorting?: boolean;
    allowMultiColumnSorting?: boolean;
    showSortIndex?: boolean;
    allowFiltering?: boolean;
    filterCaseSensitivity?: 'CaseSensitive' | 'CaseInsensitive';
    logicalOperator?: 'And' | 'Or';
    allowPaging?: boolean;
    pageSize?: number;
    pageSizeOptions?: readonly number[];
    pageNumbersCount?: number;
    pagerPosition?: PagerPosition;
    showPagingSummary?: boolean;
    showPageSizeSelector?: boolean;
    selectionMode?: GridSelectionMode;
    selectedKeys?: readonly (string | number)[];
    onSelectionChange?: (keys: readonly (string | number)[]) => void;
    showColumnPicker?: boolean;
    columnPickerText?: string;
    allowColumnResize?: boolean;
    allowColumnReorder?: boolean;
    allowGrouping?: boolean;
    groupPanelText?: string;
    groupExpanded?: boolean;
    aggregates?: readonly GridAggregate<TItem>[];
    showExportButton?: boolean;
    exportFileName?: string;
    /**
     * Server-side mode: rows are the current window returned by the server;
     * sorting/filtering/paging report the requested range via onRangeChange
     * instead of running client-side (Radzen LoadData parity).
     */
    serverMode?: boolean;
    totalCount?: number;
    onRangeChange?: (range: GridRange) => void;
    /** Render only the visible row window inside a scroll viewport. */
    virtualize?: boolean;
    virtualRowHeight?: number;
    virtualHeight?: number;
    editMode?: 'None' | 'Single' | 'EditRow';
    allowRowCreate?: boolean;
    /** Render an expandable detail row for each data row. */
    renderRowDetail?: (row: TItem) => ReactNode;
    expandedRowKeys?: readonly (string | number)[];
    onExpandedRowKeysChange?: (keys: readonly (string | number)[]) => void;
    onRowUpdate?: (original: TItem, updated: TItem) => void;
    onRowCreate?: (row: TItem) => void;
    onRowDelete?: (row: TItem) => void;
    isLoading?: boolean;
    empty?: ReactNode;
    ariaLabel?: string;
    className?: string;
    onRowClick?: (row: TItem) => void;
}
export declare function DataGrid<TItem = unknown>({ columns, rows, rowKey, allowSorting, allowMultiColumnSorting, showSortIndex, allowFiltering, filterCaseSensitivity, logicalOperator, allowPaging, pageSize, pageSizeOptions, pageNumbersCount, pagerPosition, showPagingSummary, showPageSizeSelector, selectionMode, selectedKeys, onSelectionChange, showColumnPicker, columnPickerText, allowColumnResize, allowColumnReorder, allowGrouping, groupPanelText, groupExpanded, aggregates, showExportButton, exportFileName, serverMode, totalCount, onRangeChange, virtualize, virtualRowHeight, virtualHeight, editMode, allowRowCreate, onRowUpdate, onRowCreate, onRowDelete, isLoading, empty, ariaLabel, className, onRowClick, renderRowDetail, expandedRowKeys, onExpandedRowKeysChange, }: DataGridProps<TItem>): import("react").JSX.Element;
