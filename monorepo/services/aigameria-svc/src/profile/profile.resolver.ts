import { Resolver, Query, Mutation, Args, Context } from '@nestjs/graphql';
import { ProfileService } from './profile.service';
import { AigameriaProfile } from './profile.entity';
import { CreateProfileInput, UpdateProfileInput } from './profile.input';

@Resolver(() => AigameriaProfile)
export class ProfileResolver {
  constructor(private readonly profileService: ProfileService) {}

  @Query(() => AigameriaProfile, { nullable: true })
  async aigameriaProfile(@Context() context: any): Promise<AigameriaProfile | null> {
    const userId = context.userId;
    if (!userId) {
      return null;
    }
    return this.profileService.findByUserId(userId);
  }

  @Mutation(() => AigameriaProfile)
  async createAigameriaProfile(
    @Args('input') input: CreateProfileInput,
    @Context() context: any,
  ): Promise<AigameriaProfile> {
    const userId = context.userId;
    if (!userId) {
      throw new Error('User not authenticated');
    }
    return this.profileService.create(userId, input);
  }

  @Mutation(() => AigameriaProfile)
  async updateAigameriaProfile(
    @Args('input') input: UpdateProfileInput,
    @Context() context: any,
  ): Promise<AigameriaProfile> {
    const userId = context.userId;
    if (!userId) {
      throw new Error('User not authenticated');
    }
    return this.profileService.update(userId, input);
  }
}
