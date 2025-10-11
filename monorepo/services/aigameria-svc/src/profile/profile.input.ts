import { InputType, Field, Int } from '@nestjs/graphql';

@InputType()
export class CreateProfileInput {
  @Field(() => Int, { defaultValue: 0 })
  mmr?: number;

  @Field({ nullable: true })
  playstyle?: string;
}

@InputType()
export class UpdateProfileInput {
  @Field(() => Int)
  mmr: number;

  @Field({ nullable: true })
  playstyle?: string;
}
