import { useState } from 'react';
import { Button } from '@larder/ui';
import { InvoicePreview } from './invoices/InvoicePreview';
import { OrderTable } from './orders/OrderTable';
import { SlotCalendar } from './slots/SlotCalendar';

type Tab = 'orders' | 'invoices' | 'slots';

export function App() {
  const [tab, setTab] = useState<Tab>('orders');
  return (
    <>
      <nav>
        {(['orders', 'invoices', 'slots'] as const).map((t) => (
          <Button key={t} variant={t === tab ? 'primary' : 'secondary'} onClick={() => setTab(t)}>{t}</Button>
        ))}
      </nav>
      {tab === 'orders' && <OrderTable />}
      {tab === 'invoices' && <InvoicePreview />}
      {tab === 'slots' && <SlotCalendar />}
    </>
  );
}
