import type { Order } from '@larder/api-client';

export function OrderDetail({ order }: { order: Order }) {
  return (
    <section>
      <h2>Order {order.orderId}</h2>
      <ul>
        {order.lines.map((l) => (
          <li key={l.sku}>
            {l.name} × {l.quantity}
          </li>
        ))}
      </ul>
    </section>
  );
}
