import * as XLSX from 'xlsx';
import { Currency } from './formatCurrency';

interface LoanDetails {
  principal: number;
  rate: number;
  tenure: number;
  isTenureInMonths: boolean;
  emi: number;
  totalInterest: number;
  totalPayment: number;
}

interface ScheduleRow {
  month: number;
  interest: number;
  principal: number;
  total: number;
  remainingPrincipal: number;
}

export const exportToExcel = (
  loanDetails: LoanDetails,
  schedule: ScheduleRow[]
) => {

  const summaryData = [
    ['Loan Summary'],
    ['Loan Amount', Currency(loanDetails.principal)],
    ['Interest Rate', `${loanDetails.rate}%`],
    ['Tenure', `${loanDetails.tenure} ${loanDetails.isTenureInMonths ? 'months' : 'years'}`],
    ['Monthly EMI', Currency(loanDetails.emi)],
    ['Total Interest', Currency(loanDetails.totalInterest)],
    ['Total Payment', Currency(loanDetails.totalPayment)],
    ['Generated On', new Date().toLocaleDateString()],
    [],
  ];

  const scheduleSheetData = [
    ['Amortization Schedule'],
    ['Month', 'Opening Balance (₹)', 'EMI (₹)', 'Principal (₹)', 'Interest (₹)', 'Closing Balance (₹)'],
    ...schedule.map((row) => {
      const openingBalance = row.remainingPrincipal + row.principal;
      return [
        row.month,
        Currency(openingBalance),
        Currency(row.total),
        Currency(row.principal),
        Currency(row.interest),
        Currency(row.remainingPrincipal),
      ];
    }),
    [],
  ];

  const combinedData = [
    ...summaryData,
    ...scheduleSheetData
  ];

  const combinedSheet = XLSX.utils.aoa_to_sheet(combinedData);
  const headerRows = [0, 9, 9 + schedule.length + 2];
  headerRows.forEach((r) => {
    const firstCell = XLSX.utils.encode_cell({ r, c: 0 });
    if (combinedSheet[firstCell]) {
      combinedSheet[firstCell].s = {
        font: { bold: true, color: { rgb: 'FFFFFF' } },
        fill: { fgColor: { rgb: '1D4ED8' } },
        alignment: { horizontal: 'center' },
      };
    }
  });

  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, combinedSheet, 'Loan Report');
  XLSX.writeFile(wb, 'Loan_Report.xlsx');
};