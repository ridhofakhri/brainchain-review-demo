// Demo target for an AI code review: a cart total with a planted bug.
export function cartTotal(items) {
  let total = 0;
  for (const item of items) {
    total += item.price * item.qty;
  }
  // BUG (planted for the review demo): discount applied twice.
  return total;
}
