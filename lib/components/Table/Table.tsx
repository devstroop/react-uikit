import { type ReactNode } from 'react';
import styles from './Table.module.css';

export type GridLines = 'default' | 'both' | 'none' | 'horizontal' | 'vertical';

export interface Column<T> {
  key: string;
  header: ReactNode;
  align?: 'start' | 'center' | 'end';
  render?: (row: T) => ReactNode;
}

export interface TableProps<T> {
  columns: readonly Column<T>[];
  rows: readonly T[];
  rowKey: (row: T) => string;
  empty?: ReactNode;
  caption?: ReactNode;
  gridLines?: GridLines;
  allowAlternatingRows?: boolean;
  className?: string;
  /** Called when a row is clicked. */
  onRowClick?: (row: T) => void;
  /** Key of the currently selected row (for highlighting). */
  selectedRowKey?: string;
  /** Render nothing when false. Defaults to true. */
  visible?: boolean;
}

export function Table<T>({
  columns,
  rows,
  rowKey,
  empty,
  caption,
  gridLines = 'default',
  allowAlternatingRows = true,
  className,
  onRowClick,
  selectedRowKey,
  visible = true,
}: TableProps<T>) {
  if (visible === false) return null;
  const lineClass =
    gridLines === 'default' || gridLines === 'both' ? '' : styles[gridLines];
  return (
    <div className={[styles.wrap, className].filter(Boolean).join(' ')}>
      <table
        className={[
          styles.table,
          lineClass,
          allowAlternatingRows ? styles.alternating : '',
        ]
          .filter(Boolean)
          .join(' ')}
      >
        {caption != null && (
          <caption className={styles.caption}>{caption}</caption>
        )}
        <thead>
          <tr>
            {columns.map((column) => (
              <th
                key={column.key}
                className={
                  column.align != null ? styles[column.align] : undefined
                }
                scope="col"
              >
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr
              key={rowKey(row)}
              className={
                selectedRowKey === rowKey(row) ? styles.selected : undefined
              }
              onClick={onRowClick ? () => onRowClick(row) : undefined}
              style={onRowClick ? { cursor: 'pointer' } : undefined}
            >
              {columns.map((column) => (
                <td
                  key={column.key}
                  className={
                    column.align != null ? styles[column.align] : undefined
                  }
                >
                  {column.render != null
                    ? column.render(row)
                    : (row as Record<string, ReactNode>)[column.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {rows.length === 0 && empty != null && (
        <div className={styles.empty}>{empty}</div>
      )}
    </div>
  );
}
