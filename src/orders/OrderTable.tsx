import type { Order } from '@larder/api-client';
import { useEffect, useState } from 'react';
import { api } from '../api';
import { OrderDetail } from './OrderDetail';

export function OrderTable() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [selected, setSelected] = useState<Order | null>(null);

  useEffect(() => {
    void api.listOrders().then(setOrders);
  }, []);

  return (
    <>
      <table>
        <thead>
          <tr><th>Order</th><th>Customer</th><th>Status</th><th>Total</th></tr>
        </thead>
        <tbody>
          {orders.map((o) => (
            <tr key={o.orderId} onClick={() => setSelected(o)}>
              <td>{o.orderId}</td>
              <td>{o.customerName}</td>
              <td>{o.fulfilmentStatus}</td>
              <td>{(o.totalMinor / 100).toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {selected && <OrderDetail order={selected} />}
    </>
  );
}
