import { Entity, Column, OneToOne, JoinColumn, OneToMany, Index } from 'typeorm';
import { BaseEntity } from '../../../common/entities/base.entity';
import { User } from '../../auth/entities/user.entity';
import { Booking } from '../../booking/entities/booking.entity';
import { QueueEntry } from '../../queue/entities/queue-entry.entity';
import { Notification } from '../../notification/entities/notification.entity';

@Entity('clients')
export class Client extends BaseEntity {
  @OneToOne(() => User, (user) => user.client)
  @JoinColumn({ name: 'user_id' })
  user: User;

  @Column({ name: 'user_id' })
  userId: string;

  @Index()
  @Column({ name: 'phone', nullable: true })
  phone: string;

  @Column({ name: 'visit_count', default: 0 })
  visitCount: number;

  @Column('text', { name: 'notes', nullable: true })
  notes: string;

  @OneToMany(() => Booking, (booking) => booking.client)
  bookings: Booking[];

  @OneToMany(() => QueueEntry, (entry) => entry.client)
  queueEntries: QueueEntry[];

  @OneToMany(() => Notification, (notification) => notification.client)
  notifications: Notification[];
}