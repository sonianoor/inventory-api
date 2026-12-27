function calculateStock(quantity, sold) {
  const valid = (n) => Number.isInteger(n) && n >= 0;
  if (!valid(quantity) || !valid(sold)) {
    throw new Error('quantity and sold must be non-negative integers');
  }
  if (sold > quantity) throw new Error('sold cannot exceed quantity');
  return quantity - sold;
}
module.exports = { calculateStock };