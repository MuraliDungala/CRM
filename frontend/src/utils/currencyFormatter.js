/**
 * Format currency values to Indian Rupees (₹)
 * 
 * @param {number} value - The numeric value to format
 * @param {boolean} showSymbol - Whether to show the ₹ symbol (default: true)
 * @param {boolean} showDecimal - Whether to show decimal places (default: true)
 * @returns {string} Formatted currency string in Indian format (e.g., ₹3,58,000)
 * 
 * @examples
 * formatCurrencyINR(358000)          // ₹3,58,000
 * formatCurrencyINR(11188)           // ₹11,188
 * formatCurrencyINR(50000.50)        // ₹50,000.50
 * formatCurrencyINR(50000, false)    // 50,000 (without symbol)
 */
export const formatCurrencyINR = (value, showSymbol = true, showDecimal = true) => {
  // Handle null, undefined, or non-numeric values
  if (value === null || value === undefined || isNaN(value)) {
    return showSymbol ? '₹0' : '0';
  }

  // Convert to number if string
  const numValue = typeof value === 'string' ? parseFloat(value) : value;

  try {
    const formatter = new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: showDecimal ? 0 : 0,
      maximumFractionDigits: showDecimal ? 2 : 0,
    });

    const formatted = formatter.format(numValue);

    // Remove the currency symbol if not needed
    if (!showSymbol) {
      return formatted.replace('₹', '').trim();
    }

    return formatted;
  } catch (error) {
    console.error('Error formatting currency:', error);
    return showSymbol ? `₹${numValue}` : `${numValue}`;
  }
};

/**
 * Format a value as abbreviated currency (e.g., ₹3.5L instead of ₹3,50,000)
 * Useful for dashboard cards and charts
 * 
 * @param {number} value - The numeric value to format
 * @returns {string} Abbreviated currency string (e.g., ₹3.5L, ₹2.1Cr)
 * 
 * @examples
 * formatCurrencyAbbreviated(350000)  // ₹3.5L
 * formatCurrencyAbbreviated(2100000) // ₹2.1Cr
 */
export const formatCurrencyAbbreviated = (value) => {
  if (value === null || value === undefined || isNaN(value)) {
    return '₹0';
  }

  const numValue = typeof value === 'string' ? parseFloat(value) : value;

  if (numValue >= 10000000) {
    // Crore (Cr) - 1 Cr = 1,00,00,000
    return `₹${(numValue / 10000000).toFixed(1)}Cr`;
  } else if (numValue >= 100000) {
    // Lakh (L) - 1 L = 1,00,000
    return `₹${(numValue / 100000).toFixed(1)}L`;
  } else if (numValue >= 1000) {
    // Thousand (K) - 1 K = 1,000
    return `₹${(numValue / 1000).toFixed(1)}K`;
  } else {
    return `₹${numValue.toFixed(0)}`;
  }
};

/**
 * Parse an Indian currency string to a number
 * 
 * @param {string} currencyString - Currency string (e.g., "₹3,58,000" or "₹3.5L")
 * @returns {number} Parsed numeric value
 * 
 * @examples
 * parseCurrencyINR('₹3,58,000')     // 358000
 * parseCurrencyINR('₹3.5L')         // 350000
 */
export const parseCurrencyINR = (currencyString) => {
  if (!currencyString) return 0;

  let str = currencyString.toString().trim();

  // Remove ₹ symbol
  str = str.replace('₹', '').trim();

  // Handle abbreviated formats
  if (str.includes('Cr')) {
    return parseFloat(str.replace('Cr', '')) * 10000000;
  }
  if (str.includes('L')) {
    return parseFloat(str.replace('L', '')) * 100000;
  }
  if (str.includes('K')) {
    return parseFloat(str.replace('K', '')) * 1000;
  }

  // Remove commas and parse
  return parseFloat(str.replace(/,/g, ''));
};

/**
 * Compare two values and return percentage change
 * Used for analytics and trend indicators
 * 
 * @param {number} current - Current value
 * @param {number} previous - Previous value
 * @returns {object} Object with percentage and trend direction
 * 
 * @example
 * calculatePercentageChange(358000, 318000)
 * // { percentage: 12.6, trend: 'up', sign: '+' }
 */
export const calculatePercentageChange = (current, previous) => {
  if (previous === 0) {
    return {
      percentage: 0,
      trend: current > 0 ? 'up' : 'down',
      sign: current > 0 ? '+' : '',
    };
  }

  const change = ((current - previous) / previous) * 100;

  return {
    percentage: Math.abs(change).toFixed(1),
    trend: change > 0 ? 'up' : change < 0 ? 'down' : 'neutral',
    sign: change > 0 ? '+' : change < 0 ? '-' : '',
  };
};

export default formatCurrencyINR;
