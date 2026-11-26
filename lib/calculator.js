// Pure helper functions – easy to unit test on their own.

/**
 * Parses a query-string value into a number.
 * Returns NaN for missing, empty or non-numeric input.
 */
function parseNumber(value) {
  if (value === undefined || value === null || String(value).trim() === "") {
    return NaN;
  }
  return Number(value);
}

function add(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

module.exports = { parseNumber, add, multiply };
