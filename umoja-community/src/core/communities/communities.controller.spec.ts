import { Test, TestingModule } from '@nestjs/testing';
import { NotFoundException } from '@nestjs/common';
import { describe, it, expect, beforeEach } from 'vitest';
import { CommunitiesController } from './communities.controller.js';
import { CommunitiesService } from './communities.service.js';

describe('CommunitiesController', () => {
  let controller: CommunitiesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CommunitiesController],
      providers: [CommunitiesService],
    }).compile();

    controller = module.get<CommunitiesController>(CommunitiesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('creates and returns a community', () => {
    const created = controller.create({
      name: 'Umoja Youth',
      description: 'A group for young people',
    });
    expect(created.id).toBeDefined();
    expect(created.name).toBe('Umoja Youth');
    expect(created.type).toBe('public');
    expect(created.createdAt).toBeInstanceOf(Date);
  });

  it('lists communities and filters by search', () => {
    controller.create({ name: 'Umoja Youth', description: 'Youth group' });
    controller.create({ name: 'Book Club', description: 'Readers' });

    expect(controller.findAll()).toHaveLength(2);
    expect(controller.findAll('umoja')).toHaveLength(1);
    expect(controller.findAll('zzz')).toHaveLength(0);
  });

  it('returns one community by id', () => {
    const created = controller.create({ name: 'Umoja Youth', description: 'Youth group' });
    expect(controller.findOne(created.id).name).toBe('Umoja Youth');
  });

  it('throws NotFoundException for an unknown id', () => {
    expect(() => controller.findOne('missing')).toThrow(NotFoundException);
  });
});