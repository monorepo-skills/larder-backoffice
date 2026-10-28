import type { DeliverySlot } from '@larder/api-client';
import { useEffect, useState } from 'react';
import { api } from '../api';

const fmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Amsterdam', dateStyle: 'medium', timeStyle: 'short' });

export function SlotCalendar() {
  const [slots, setSlots] = useState<DeliverySlot[]>([]);
  useEffect(() => {
    void api.listDeliverySlots().then(setSlots);
  }, []);

  return (
    <ol>
      {slots.map((s) => (
        <li key={s.id}>{fmt.format(new Date(s.startsAtUtc))} ({s.capacity - s.booked} left)</li>
      ))}
    </ol>
  );
}
