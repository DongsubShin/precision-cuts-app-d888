import { Controller, Get, Post, Body, Param, UseGuards, Patch } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { ClientService } from './client.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRole } from '../auth/entities/user.entity';

@ApiTags('Client CRM')
@Controller('clients')
@UseGuards(JwtAuthGuard, RolesGuard)
export class ClientController {
  constructor(private readonly clientService: ClientService) {}

  @Get()
  @Roles(UserRole.ADMIN, UserRole.BARBER)
  @ApiOperation({ summary: 'List all clients (Admin/Barber only)' })
  findAll() {
    return this.clientService.findAll();
  }

  @Get(':id/history')
  @ApiOperation({ summary: 'Get client visit history' })
  getHistory(@Param('id') id: string) {
    return this.clientService.getHistory(id);
  }

  @Patch(':id/notes')
  @Roles(UserRole.BARBER, UserRole.ADMIN)
  updateNotes(@Param('id') id: string, @Body('notes') notes: string) {
    return this.clientService.updateNotes(id, notes);
  }
}