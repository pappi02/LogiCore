import React from 'react';
import { Plus } from 'lucide-react';
import b from '../../styles/blocks.module.css';

export const Faq: React.FC<{ items: { q: string; a: string }[] }> = ({ items }) => (
  <div className={b.faq}>
    {items.map((item, i) => (
      <details key={item.q} className={b.faqItem} open={i === 0}>
        <summary>
          {item.q}
          <Plus size={20} />
        </summary>
        <p>{item.a}</p>
      </details>
    ))}
  </div>
);
