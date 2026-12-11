// Demo target for an AI code review: a cart total with a planted bug.
export function cartTotal(items, discountRate = 0) {
  let total = 0;
  for (const item of items) {
    total += item.price * item.qty;
  }
  const discounted = total * (1 - discountRate);
  // BUG (planted for the review demo): discount applied twice.
  return discounted * (1 - discountRate);
}

// demo trigger treatment
