// A made-up shopping cart used to try out the review workflow.
export function cartTotal(items) {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}
