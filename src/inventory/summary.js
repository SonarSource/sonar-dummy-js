/** Returns the item count, total stock value, and item with the highest unit price. */
function summarize(items) {
  let totalValue = 0;
  let mostExpensive = null;

  for (const item of items) {
    totalValue += item.price * item.quantity;
    if (mostExpensive === null || item.price > mostExpensive.price) {
      mostExpensive = item;
    }
  }

  return {
    count: items.length,
    totalValue,
    mostExpensive: mostExpensive === null ? null : { ...mostExpensive },
  };
}

module.exports = { summarize };
