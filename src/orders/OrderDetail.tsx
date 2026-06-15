import type { Order } from '@larder/api-client';

export function OrderDetail({ order }: { order: Order }) {
  return (
    <section>
      <h2>Order {order.orderId}</h2>
      <ul>
        {order.lines.map((l) => (
          <li key={l.productId}>
            {l.name} × {l.quantity}
            {l.allowSubstitution ? ' (substitute if out of stock)' : ' (no substitutes)'}
          </li>
        ))}
      </ul>
    </section>
  );
}
