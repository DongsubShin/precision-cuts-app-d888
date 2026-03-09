import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between } from 'typeorm';
import { Booking, BookingStatus } from './entities/booking.entity';
import { CreateBookingDto } from './dto/create-booking.dto';
import { Service } from '../service/entities/service.entity';
import { NotificationService } from '../notification/notification.service';
import { NotificationType } from '../notification/entities/notification.entity';

@Injectable()
export class BookingService {
  constructor(
    @InjectRepository(Booking) private bookingRepo: Repository<Booking>,
    @InjectRepository(Service) private serviceRepo: Repository<Service>,
    private notificationService: NotificationService,
  ) {}

  async create(clientId: string, dto: CreateBookingDto) {
    const service = await this.serviceRepo.findOneBy({ id: dto.serviceId });
    if (!service) throw new NotFoundException('Service not found');

    const start = new Date(dto.startTime);
    const end = new Date(start.getTime() + service.durationMinutes * 60000);

    // Check for overlaps
    const overlap = await this.bookingRepo.findOne({
      where: {
        barberId: dto.barberId,
        status: BookingStatus.CONFIRMED,
        startTime: Between(start, end),
      },
    });

    if (overlap) throw new BadRequestException('Barber is already booked for this time');

    const booking = this.bookingRepo.create({
      ...dto,
      clientId,
      endTime: end,
      status: BookingStatus.CONFIRMED,
    });

    const saved = await this.bookingRepo.save(booking);

    // Trigger SMS Reminder (Scheduled)
    await this.notificationService.create({
      clientId,
      bookingId: saved.id,
      type: NotificationType.SMS,
      content: `Reminder: Your haircut is scheduled for ${start.toLocaleString()}`,
      scheduledAt: new Date(start.getTime() - 2 * 60 * 60000), // 2 hours before
    });

    return saved;
  }

  async findAllByClient(clientId: string) {
    return this.bookingRepo.find({ where: { clientId }, relations: ['barber', 'service'] });
  }

  async updateStatus(id: string, status: BookingStatus) {
    const booking = await this.bookingRepo.findOneBy({ id });
    if (!booking) throw new NotFoundException('Booking not found');
    booking.status = status;
    return this.bookingRepo.save(booking);
  }
}