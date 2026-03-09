import { Entity, Column, OneToOne, JoinColumn, OneToMany, Index } from 'typeorm';
import { BaseEntity } from '../../../common/entities/base.entity';
import { User } from '../../auth/entities/user.entity';
import { Booking } from '../../booking/entities/booking.entity';
import { QueueEntry } from '../../queue/entities/queue-entry.entity';

@Entity('barbers')
export class Barber extends BaseEntity {
  @OneToOne(() => User, (user) => user.barber)
  @JoinColumn({ name: 'user_id' })
  user: User;

  @Column({ name: 'user_id' })
  userId: string;

  @Column('text', { array: true, default: '{}' })
  specialties: string[];

  @Column('jsonb', { name: 'working_hours', default: {} })
  workingHours: Record<string, { open: string; close: string; isClosed: boolean }>;

  @Index()
  @Column({ name: 'is_active', default: true })
  isActive: boolean;

  @OneToMany(() => Booking, (booking) => booking.barber)
  bookings: Booking[];

  @OneToMany(() => QueueEntry, (entry) => entry.barber)
  queueEntries: QueueEntry[];
}