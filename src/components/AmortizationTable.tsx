"use client";
import dynamic from 'next/dynamic';
import { formatCurrency } from '../types/formatCurrency';

const FaAnglesDown = dynamic(
  () => import('react-icons/fa6').then((mod) => mod.FaAnglesDown),
  { ssr: false, loading: () => <span>↓</span> }
);
const FaAngleUp = dynamic(
  () => import('react-icons/fa6').then((mod) => mod.FaAngleUp),
  { ssr: false, loading: () => <span>↑</span> }
);

export interface PaymentScheduleItem {
  month: number;
  principal: number;
  interest: number;
  total: number;
  remainingPrincipal: number;
}

interface AmortizationTableProps {
  schedule: PaymentScheduleItem[];
  showAll: boolean;
  onToggleShowAll: () => void;
}

const PREVIEW_ROWS = 10;

const AmortizationTable = ({ schedule, showAll, onToggleShowAll }: AmortizationTableProps) => {
  if (schedule.length === 0) {
    return (
      <div className="animate-pulse space-y-3" aria-hidden="true">
        <div className="w-full h-10 bg-gray-200 dark:bg-white/10 rounded" />
        {[...Array(6)].map((_, i) => (
          <div key={i} className="h-10 bg-gray-100 dark:bg-white/5 rounded" />
        ))}
      </div>
    );
  }

  const rows = showAll ? schedule : schedule.slice(0, PREVIEW_ROWS);

  return (
    <div>
      {/* Desktop / tablet: standard table */}
      <div className="hidden sm:block w-full overflow-x-auto">
        <table className="w-full text-sm text-center border border-gray-200 dark:border-white/10 rounded-lg overflow-hidden">
          <thead className="bg-sky-600 text-white">
            <tr>
              <th scope="col" className="py-2.5 px-4 font-medium">Month</th>
              <th scope="col" className="py-2.5 px-4 font-medium">Principal (₹)</th>
              <th scope="col" className="py-2.5 px-4 font-medium">Interest (₹)</th>
              <th scope="col" className="py-2.5 px-4 font-medium">Total (₹)</th>
              <th scope="col" className="py-2.5 px-4 font-medium">Balance (₹)</th>
            </tr>
          </thead>
          <tbody className="text-gray-700 dark:text-gray-200">
            {rows.map((row) => (
              <tr key={row.month} className="odd:bg-white even:bg-gray-50 dark:odd:bg-white/5 dark:even:bg-transparent border-t border-gray-100 dark:border-white/5">
                <td className="py-2 px-4">{row.month}</td>
                <td className="py-2 px-4">{formatCurrency(row.principal)}</td>
                <td className="py-2 px-4">{formatCurrency(row.interest)}</td>
                <td className="py-2 px-4">{formatCurrency(row.total)}</td>
                <td className="py-2 px-4">{formatCurrency(row.remainingPrincipal)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile: card list — a five-column table would either force horizontal
          scrolling or shrink text past legibility on a phone screen. */}
      <ul className="sm:hidden space-y-2">
        {rows.map((row) => (
          <li
            key={row.month}
            className="rounded-lg border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 p-3"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-semibold text-gray-800 dark:text-gray-100">
                Month {row.month}
              </span>
              <span className="text-xs text-gray-500 dark:text-gray-400">
                Balance {formatCurrency(row.remainingPrincipal)}
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2 text-center text-xs">
              <div>
                <p className="text-gray-500 dark:text-gray-400">Principal</p>
                <p className="font-medium text-blue-700 dark:text-blue-300">{formatCurrency(row.principal)}</p>
              </div>
              <div>
                <p className="text-gray-500 dark:text-gray-400">Interest</p>
                <p className="font-medium text-rose-700 dark:text-rose-300">{formatCurrency(row.interest)}</p>
              </div>
              <div>
                <p className="text-gray-500 dark:text-gray-400">Total</p>
                <p className="font-medium text-gray-800 dark:text-gray-100">{formatCurrency(row.total)}</p>
              </div>
            </div>
          </li>
        ))}
      </ul>

      {schedule.length > PREVIEW_ROWS && (
        <div className="text-center mt-4">
          <button
            type="button"
            className="inline-flex items-center gap-2 min-h-[44px] px-4 bg-sky-600 hover:bg-sky-500 text-white text-sm font-medium rounded-md transition-colors cursor-pointer"
            onClick={onToggleShowAll}
            aria-expanded={showAll}
          >
            {showAll ? (
              <>
                Show less <FaAngleUp aria-hidden="true" />
              </>
            ) : (
              <>
                Show all {schedule.length} months <FaAnglesDown aria-hidden="true" />
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
};

export default AmortizationTable;
