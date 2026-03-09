import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { QueueEntry, QueueStatus } from './entities/queue-entry.entity';
import { Service } from '../service/entities/service.entity';

@Injectable()
export class QueueService {
  constructor(
    @InjectRepository(QueueEntry) private queueRepo: Repository<QueueEntry>,
    @InjectRepository(Service) private serviceRepo: Repository<Service>,
  ) {}

  async joinQueue(clientId: string, serviceId: string) {
    const service = await this.serviceRepo.findOneBy({ id: serviceId });
    const currentQueue = await this.queueRepo.find({
      where: { status: QueueStatus.WAITING },
      order: { position: 'ASC' },
    });

    const lastPosition = currentQueue.length > 0 ? currentQueue[currentQueue.length - 1].position : 0;
    const totalWait = currentQueue.reduce((acc, curr) => acc + 20, 0); // Simplified: 20 mins per person

    const entry = this.queueRepo.create({
      clientId,
      serviceId,
      position: lastPosition + 1,
      status: QueueStatus.WAITING,
      estimatedWaitMinutes: totalWait,
    });

    return this.queueRepo.save(entry);
  }

  async getLiveQueue() {
    return this.queueRepo.find({
      where: { status: QueueStatus.WAITING },
      relations: ['client', 'service', 'barber'],
      order: { position: 'ASC' },
    });
  }

  async advanceQueue(entryId: string, barberId: string) {
    const entry = await this.queueRepo.findOneBy({ id: entryId });
    entry.status = QueueStatus.SERVING;
    entry.barberId = barberId;
    
    // Update others
    await this.queueRepo.createQueryBuilder()
      .update(QueueEntry)
      .set({ position: () => 'position - 1' })
      .where('status = :status', { status: QueueStatus.WAITING })
      .execute();

    return this.queueRepo.save(entry);
  }
}