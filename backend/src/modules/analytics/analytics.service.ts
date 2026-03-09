import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Booking, BookingStatus } from '../booking/entities/booking.entity';
import { Client } from '../client/entities/client.entity';

@Injectable()
export class AnalyticsService {
  constructor(
    @InjectRepository(Booking) private bookingRepo: Repository<Booking>,
    @InjectRepository(Client) private clientRepo: Repository<Client>,
  ) {}

  async getDashboardStats() {
    const totalRevenue = await this.bookingRepo
      .createQueryBuilder('booking')
      .leftJoin('booking.service', 'service')
      .where('booking.status = :status', { status: BookingStatus.COMPLETED })
      .select('SUM(service.price)', 'total')
      .getRawOne();

    const totalVisits = await this.bookingRepo.count({
      where: { status: BookingStatus.COMPLETED },
    });

    const newClients = await this.clientRepo.count();

    return {
      revenue: parseFloat(totalRevenue?.total || 0),
      visits: totalVisits,
      clients: newClients,
      averageTicket: totalVisits > 0 ? parseFloat(totalRevenue?.total || 0) / totalVisits : 0,
    };
  }
}