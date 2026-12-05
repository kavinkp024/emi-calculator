import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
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

export const exportToPDF = (
    loanDetails: LoanDetails,
    schedule: ScheduleRow[],
): void => {
    const doc = new jsPDF();

    const footer = (doc: jsPDF) => {
        const pageCount = doc.getNumberOfPages();
        for (let i = 1; i <= pageCount; i++) {
            doc.setPage(i);
            doc.setFontSize(10);
            doc.setTextColor(150);
            doc.text('Generated from YourDomain.com', 105, 290, { align: 'center' });
            doc.text(`Page ${i} of ${pageCount}`, 200, 290, { align: 'right' });
        }
    };

    doc.setFontSize(18);
    doc.text('Loan Summary Report', 14, 20);
    doc.setFont('helvetica', 'normal');

    autoTable(doc, {
        startY: 30,
        body: [
            ['Loan Amount', Currency(loanDetails.principal)],
            ['Interest Rate', `${loanDetails.rate}%`],
            ['Tenure', `${loanDetails.tenure} ${loanDetails.isTenureInMonths ? 'months' : 'years'}`],
            ['Monthly EMI', Currency(loanDetails.emi)],
            ['Total Interest', Currency(loanDetails.totalInterest)],
            ['Total Payment', Currency(loanDetails.totalPayment)],
            ['Generated On', new Date().toLocaleDateString()],
        ],
        styles: { font: 'helvetica', fontSize: 12, textColor: 20 },
        theme: 'grid',
        margin: { bottom: 10 },
    });

    const summaryEndY = (doc).lastAutoTable.finalY + 10;

    doc.setFontSize(18);
    doc.text('Loan Period Schedule', 14, summaryEndY);

    autoTable(doc, {
        startY: summaryEndY + 5,
        head: [['Month', 'Opening Balance', 'EMI', 'Principal', 'Interest', 'Closing Balance']],
        body: schedule.map((row) => {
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
        styles: { font: 'helvetica', fontSize: 10 },
        theme: 'grid',
    });
    footer(doc);

    doc.save('Loan_Report.pdf');
};

