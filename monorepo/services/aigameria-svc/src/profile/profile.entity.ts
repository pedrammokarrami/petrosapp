import { ObjectType, Field, ID } from '@nestjs/graphql';
import { User } from './user.entity';

@ObjectType()
export class AigameriaProfile {
  @Field(() => ID)
  id: string;

  @Field()
  userId: string;

  @Field(() => Int)
  mmr: number;

  @Field({ nullable: true })
  playstyle?: string;

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;

  @Field(() => User, { nullable: true })
  user?: User;
}
