import React from 'react';
import { BedDouble, CheckCircle2, MessageSquareText, Smartphone } from 'lucide-react';
import unistayMark from '../../assets/unistay/unistay-mark.svg';
import styles from './UniStayMock.module.css';

const rooms = [
  { name: '1A', beds: [1, 1, 1, 1] },
  { name: '1B', beds: [1, 1, 0, 1] },
  { name: '2A', beds: [1, 1, 1, 1] },
  { name: '2B', beds: [1, 2, 1, 1] },
  { name: '3A', beds: [1, 1, 1, 0] },
  { name: '3B', beds: [1, 1, 1, 1] },
];

const payments = [
  { room: 'Room 2B · Bed 1', amount: 'KES 18,000', status: 'Matched' },
  { room: 'Room 1A · Bed 3', amount: 'KES 9,000', status: 'Matched' },
  { room: 'Room 3A · Bed 2', amount: 'KES 18,000', status: 'Matched' },
];

/** Illustrative UniStay screen with sample data (not real customer figures). */
export const UniStayMock: React.FC<{ compact?: boolean }> = ({ compact = false }) => (
  <div className={`${styles.window} ${compact ? styles.compact : ''}`} aria-label="Illustration of the UniStay dashboard with sample data" role="img">
    <div className={styles.titlebar}>
      <span className={styles.dots}>
        <i />
        <i />
        <i />
      </span>
      <span className={styles.url}>app.unistay · Overview</span>
      <span className={styles.sample}>Sample data</span>
    </div>
    <div className={styles.body}>
      <div className={styles.topRow}>
        <img src={unistayMark} alt="" className={styles.mark} />
        <div>
          <strong className={styles.hostel}>Your hostel</strong>
          <span className={styles.term}>January semester</span>
        </div>
      </div>

      <div className={styles.stats}>
        <div className={styles.stat}>
          <span className={styles.statLabel}><BedDouble size={14} /> Beds filled</span>
          <span className={styles.statValue}>22 / 24</span>
        </div>
        <div className={styles.stat}>
          <span className={styles.statLabel}><Smartphone size={14} /> Paid via M-Pesa</span>
          <span className={styles.statValue}>19</span>
        </div>
        <div className={styles.stat}>
          <span className={styles.statLabel}><MessageSquareText size={14} /> Reminders due</span>
          <span className={styles.statValue}>3</span>
        </div>
      </div>

      <div className={styles.split}>
        <div className={styles.panel}>
          <span className={styles.panelTitle}>Rooms</span>
          <div className={styles.rooms}>
            {rooms.map((room) => (
              <div key={room.name} className={styles.room}>
                <span>{room.name}</span>
                <div className={styles.beds}>
                  {room.beds.map((b, i) => (
                    <i key={i} className={b === 0 ? styles.free : b === 2 ? styles.due : styles.paid} />
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className={styles.legend}>
            <span><i className={styles.paid} /> Paid</span>
            <span><i className={styles.due} /> Balance</span>
            <span><i className={styles.free} /> Free</span>
          </div>
        </div>
        {!compact && (
          <div className={styles.panel}>
            <span className={styles.panelTitle}>Latest M-Pesa payments</span>
            <ul className={styles.payments}>
              {payments.map((p) => (
                <li key={p.room}>
                  <div>
                    <strong>{p.amount}</strong>
                    <span>{p.room}</span>
                  </div>
                  <em><CheckCircle2 size={13} /> {p.status}</em>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  </div>
);
