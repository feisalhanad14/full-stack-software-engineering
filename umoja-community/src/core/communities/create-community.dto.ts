import type { CommunityType } from './community.interface.js';

export class CreateCommunityDto {
  name!: string;
  description!: string;
  type?: CommunityType;
}