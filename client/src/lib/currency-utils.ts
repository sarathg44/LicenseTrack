export function formatCurrency(amount: string | number, currency: string = 'AED'): string {
  const numAmount = typeof amount === 'string' ? parseFloat(amount) : amount;
  
  if (isNaN(numAmount)) return `${currency} 0`;
  
  const formatter = new Intl.NumberFormat('en-US', {
    minimumFractionDigits: currency === 'USD' ? 2 : 0,
    maximumFractionDigits: currency === 'USD' ? 2 : 0,
  });
  
  return `${currency} ${formatter.format(numAmount)}`;
}

export function convertCurrency(amount: string | number, fromCurrency: string, toCurrency: string): number {
  const numAmount = typeof amount === 'string' ? parseFloat(amount) : amount;
  
  if (isNaN(numAmount)) return 0;
  
  // Simple conversion rates - in a real app, you'd use a currency API
  const rates: Record<string, Record<string, number>> = {
    USD: { AED: 3.67, USD: 1 },
    AED: { USD: 0.27, AED: 1 }
  };
  
  const rate = rates[fromCurrency]?.[toCurrency] || 1;
  return numAmount * rate;
}

export function getTotalCostInAED(licenses: Array<{ cost: string; currency: string }>): number {
  return licenses.reduce((total, license) => {
    const amount = parseFloat(license.cost) || 0;
    const aedAmount = convertCurrency(amount, license.currency, 'AED');
    return total + aedAmount;
  }, 0);
}
