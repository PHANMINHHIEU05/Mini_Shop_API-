import { Module } from '@nestjs/common';
import { AuthenticatedGuard } from '../../shared/guards/authenticated.guard';
import { ProfileController } from './profile.controller';
import { ProfileService } from './profile.service';

@Module({
  controllers: [ProfileController],
  providers: [ProfileService, AuthenticatedGuard],
})
export class ProfileModule {}
