export interface Loan {
  id: number;
  principal: number | null;
  rate: number | null;
  tenure: number | null;
  emi?: number | null;
  totalInterest?: number | null;
  totalPayment?: number | null;
  processingfee?: number | string;
  bankName: string;
}