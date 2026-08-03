import { quoteBasket } from '@larder/pricing-wasm';
import type { Order } from '@larder/api-client';
import { useEffect, useState } from 'react';
import { api } from '../api';

// Uses the Rust pricing engine compiled to WebAssembly so the preview matches the
// amount the pricing service charges, to the cent.
export function InvoicePreview() {
  const [orders, setOrders] = useState<Order[]>([]);
  useEffect(() => {
    void api.listOrders().then(setOrders);
  }, []);

  return (
    <ul>
      {orders.map((o) => {
        const quote = quoteBasket(
          o.lines.map((l) => ({ productId: l.productId, unitPriceMinor: l.unitPriceMinor, quantity: l.quantity })),
          o.promoCodes,
        );
        return <li key={o.orderId}>{o.orderId}: {(quote.totalMinor / 100).toFixed(2)}</li>;
      })}
    </ul>
  );
}
