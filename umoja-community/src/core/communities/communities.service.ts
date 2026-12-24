import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import type { Community } from './community.interface.js';
import type { CreateCommunityDto } from './create-community.dto.js';

@Injectable()
export class CommunitiesService {
  // In-memory storage. It is wiped every time the server restarts.
  private communities: Community[] = [];

  findAll(search?: string): Community[] {
    if (!search) {
      return this.communities;
    }
    const term = search.toLowerCase();
    return this.communities.filter((c) => c.name.toLowerCase().includes(term));
  }

  findOne(id: string): Community {
    const community = this.communities.find((c) => c.id === id);
    if (!community) {
      throw new NotFoundException(`Community with id ${id} not found`);
    }
    return community;
  }

  create(dto: CreateCommunityDto): Community {
    if (!dto?.name || typeof dto.name !== 'string' || !dto.name.trim()) {
      throw new BadRequestException('name is required');
    }
    if (!dto.description || typeof dto.description !== 'string') {
      throw new BadRequestException('description is required');
    }
    if (dto.type && dto.type !== 'public' && dto.type !== 'private') {
      throw new BadRequestException("type must be 'public' or 'private'");
    }

    const community: Community = {
      id: randomUUID(),
      name: dto.name.trim(),
      description: dto.description,
      type: dto.type ?? 'public',
      createdAt: new Date(),
    };
    this.communities.push(community);
    return community;
  }
}