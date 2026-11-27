import { useState } from 'react';
import FAQItem from './FAQItem';

/** Single-open FAQ list. Each item owns its answer; the accordion owns which one is open. */
export default function FAQAccordion({ items }) {
  const [openId, setOpenId] = useState(null);
  return (
    <div className="space-y-2">
      {items.map((item) => (
        <FAQItem
          key={item.id}
          {...item}
          isOpen={openId === item.id}
          onToggle={() => setOpenId((current) => (current === item.id ? null : item.id))}
        />
      ))}
    </div>
  );
}
