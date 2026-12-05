export function formatCurrency(amount: number): string {
  const res = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)
  return res;
}

export const Currency = (amount: number | null | undefined): string => {
  if (typeof amount !== 'number' || isNaN(amount)) return '0.00';
  return `${amount.toLocaleString('en-IN', {
    maximumFractionDigits: 0
  })}`;
};