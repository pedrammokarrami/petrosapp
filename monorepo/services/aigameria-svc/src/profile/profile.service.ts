import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';
import { CreateProfileInput, UpdateProfileInput } from './profile.input';
import { AigameriaProfile } from './profile.entity';

@Injectable()
export class ProfileService {
  constructor(private readonly db: DatabaseService) {}

  async findByUserId(userId: string): Promise<AigameriaProfile | null> {
    const profile = await this.db.aigameriaProfile.findUnique({
      where: { userId },
      include: { user: true },
    });

    return profile ? this.mapToEntity(profile) : null;
  }

  async create(userId: string, input: CreateProfileInput): Promise<AigameriaProfile> {
    const profile = await this.db.aigameriaProfile.create({
      data: {
        userId,
        mmr: input.mmr || 0,
        playstyle: input.playstyle,
      },
      include: { user: true },
    });

    return this.mapToEntity(profile);
  }

  async update(userId: string, input: UpdateProfileInput): Promise<AigameriaProfile> {
    const profile = await this.db.aigameriaProfile.update({
      where: { userId },
      data: {
        mmr: input.mmr,
        playstyle: input.playstyle,
      },
      include: { user: true },
    });

    return this.mapToEntity(profile);
  }

  private mapToEntity(profile: any): AigameriaProfile {
    return {
      id: profile.id,
      userId: profile.userId,
      mmr: profile.mmr,
      playstyle: profile.playstyle,
      createdAt: profile.createdAt,
      updatedAt: profile.updatedAt,
      user: profile.user ? {
        id: profile.user.id,
        email: profile.user.email,
        createdAt: profile.user.createdAt,
      } : null,
    };
  }
}
