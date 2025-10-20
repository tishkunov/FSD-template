export function formatMoney(amount: number, currency: string = 'USD'): string {
  return `${amount.toFixed(2)} ${currency}`;
}
