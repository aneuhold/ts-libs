import type { WorkoutMesocycle } from '@aneuhold/core-ts-db-lib';
import type { UUID } from 'crypto';
import { describe, expect, it } from 'vitest';
import workoutTestUtil from '../../test-util/projects/workout/workoutTestUtil.js';
import WorkoutMesocycleRepository from './workout/WorkoutMesocycleRepository.js';

describe('Integration Tests', () => {
  /**
   * Uses WorkoutMesocycleRepository as a concrete subclass of BaseRepositoryWithAuditDates.
   */
  const repo = WorkoutMesocycleRepository.getRepo();
  const userPrefix = 'BaseRepositoryWithAuditDates';
  const outdatedDate = new Date('2020-01-01');

  /**
   * Gets the stored mesocycle with the given ID, even when it is soft-deleted.
   *
   * @param mesocycleId - The ID of the mesocycle to get.
   */
  const getStoredIncludingDeleted = async (
    mesocycleId: UUID
  ): Promise<WorkoutMesocycle | undefined> => {
    const [stored] = await repo.getListWithFilterIncludingDeleted({ _id: mesocycleId });
    return stored;
  };

  /**
   * Inserts a test user with one live mesocycle and one soft-deleted
   * mesocycle.
   */
  const insertLiveAndDeletedMesocycles = async () => {
    const testUser = await workoutTestUtil.insertUser(userPrefix);
    const liveMesocycle = await workoutTestUtil.insertMesocycle({ userId: testUser._id });
    const deletedMesocycle = await workoutTestUtil.insertMesocycle({ userId: testUser._id });
    await repo.deleteOne(deletedMesocycle._id);
    return { testUser, liveMesocycle, deletedMesocycle };
  };

  describe('get', () => {
    it('should leave out soft-deleted documents', async () => {
      const { deletedMesocycle } = await insertLiveAndDeletedMesocycles();

      expect(await repo.get({ _id: deletedMesocycle._id })).toBeNull();
    });
  });

  describe('getList', () => {
    it('should leave out soft-deleted documents', async () => {
      const { liveMesocycle, deletedMesocycle } = await insertLiveAndDeletedMesocycles();

      const mesocycles = await repo.getList([liveMesocycle._id, deletedMesocycle._id]);

      expect(mesocycles.map((doc) => doc._id)).toEqual([liveMesocycle._id]);
    });
  });

  describe('getListWithFilter', () => {
    it('should leave out soft-deleted documents', async () => {
      const { testUser, liveMesocycle } = await insertLiveAndDeletedMesocycles();

      const mesocycles = await repo.getListWithFilter({ userId: testUser._id });

      expect(mesocycles.map((doc) => doc._id)).toEqual([liveMesocycle._id]);
    });
  });

  describe('getListWithFilterIncludingDeleted', () => {
    it('should return live and soft-deleted documents, and no other document types', async () => {
      const { testUser, liveMesocycle, deletedMesocycle } = await insertLiveAndDeletedMesocycles();
      await workoutTestUtil.insertMicrocycle({
        userId: testUser._id,
        mesocycleId: liveMesocycle._id
      });

      const mesocycles = await repo.getListWithFilterIncludingDeleted({ userId: testUser._id });

      expect(mesocycles.map((doc) => doc._id).sort()).toEqual(
        [liveMesocycle._id, deletedMesocycle._id].sort()
      );
    });
  });

  describe('insertNew', () => {
    it("should set lastUpdatedDate to the server's time", async () => {
      const testUser = await workoutTestUtil.insertUser(userPrefix);
      const mesocycle = workoutTestUtil.createMesocycle({ userId: testUser._id });
      mesocycle.lastUpdatedDate = outdatedDate;
      const timeBeforeInsert = new Date();

      await repo.insertNew(mesocycle);

      const stored = await repo.get({ _id: mesocycle._id });
      expect(stored?.lastUpdatedDate.getTime()).toBeGreaterThanOrEqual(timeBeforeInsert.getTime());
    });
  });

  describe('insertMany', () => {
    it("should set lastUpdatedDate to the server's time", async () => {
      const testUser = await workoutTestUtil.insertUser(userPrefix);
      const mesocycle = workoutTestUtil.createMesocycle({ userId: testUser._id });
      mesocycle.lastUpdatedDate = outdatedDate;
      const timeBeforeInsert = new Date();

      await repo.insertMany([mesocycle]);

      const stored = await repo.get({ _id: mesocycle._id });
      expect(stored?.lastUpdatedDate.getTime()).toBeGreaterThanOrEqual(timeBeforeInsert.getTime());
    });
  });

  describe('insertManyIfAbsent', () => {
    it("should set lastUpdatedDate to the server's time", async () => {
      const testUser = await workoutTestUtil.insertUser(userPrefix);
      const mesocycle = workoutTestUtil.createMesocycle({ userId: testUser._id });
      mesocycle.lastUpdatedDate = outdatedDate;
      const timeBeforeInsert = new Date();

      await repo.insertManyIfAbsent([mesocycle]);

      const stored = await repo.get({ _id: mesocycle._id });
      expect(stored?.lastUpdatedDate.getTime()).toBeGreaterThanOrEqual(timeBeforeInsert.getTime());
    });

    it('should do nothing for the ID of a soft-deleted document', async () => {
      const { deletedMesocycle } = await insertLiveAndDeletedMesocycles();

      const inserted = await repo.insertManyIfAbsent([deletedMesocycle]);

      const stored = await getStoredIncludingDeleted(deletedMesocycle._id);
      expect(inserted).toHaveLength(0);
      expect(stored?.deletedDate).toBeInstanceOf(Date);
    });
  });

  describe('updateOne', () => {
    it("should set lastUpdatedDate to the server's time and leave createdDate unchanged", async () => {
      const testUser = await workoutTestUtil.insertUser(userPrefix);
      const mesocycle = await workoutTestUtil.insertMesocycle({ userId: testUser._id });
      const timeBeforeUpdate = new Date();

      await repo.updateOne({
        _id: mesocycle._id,
        title: 'Updated',
        createdDate: outdatedDate,
        lastUpdatedDate: outdatedDate
      });

      const stored = await repo.get({ _id: mesocycle._id });
      expect(stored?.lastUpdatedDate.getTime()).toBeGreaterThanOrEqual(timeBeforeUpdate.getTime());
      expect(stored?.createdDate).toEqual(mesocycle.createdDate);
    });

    it('should leave deletedDate unchanged', async () => {
      const { liveMesocycle, deletedMesocycle } = await insertLiveAndDeletedMesocycles();

      await repo.updateOne({ _id: liveMesocycle._id, deletedDate: new Date() });
      await repo.updateOne({ _id: deletedMesocycle._id, deletedDate: null });

      expect(await repo.get({ _id: liveMesocycle._id })).not.toBeNull();
      expect(await repo.get({ _id: deletedMesocycle._id })).toBeNull();
    });
  });

  describe('updateMany', () => {
    it("should set lastUpdatedDate to the server's time and leave createdDate unchanged", async () => {
      const testUser = await workoutTestUtil.insertUser(userPrefix);
      const mesocycle = await workoutTestUtil.insertMesocycle({ userId: testUser._id });
      const timeBeforeUpdate = new Date();

      await repo.updateMany([
        {
          _id: mesocycle._id,
          title: 'Updated',
          createdDate: outdatedDate,
          lastUpdatedDate: outdatedDate
        }
      ]);

      const stored = await repo.get({ _id: mesocycle._id });
      expect(stored?.lastUpdatedDate.getTime()).toBeGreaterThanOrEqual(timeBeforeUpdate.getTime());
      expect(stored?.createdDate).toEqual(mesocycle.createdDate);
    });
  });

  describe('deleteOne', () => {
    it('should soft-delete the document, setting deletedDate and lastUpdatedDate to the same time', async () => {
      const testUser = await workoutTestUtil.insertUser(userPrefix);
      const mesocycle = await workoutTestUtil.insertMesocycle({ userId: testUser._id });

      const result = await repo.deleteOne(mesocycle._id);

      const stored = await getStoredIncludingDeleted(mesocycle._id);
      expect(result.deletedCount).toBe(1);
      expect(stored?.deletedDate).toBeInstanceOf(Date);
      expect(stored?.lastUpdatedDate).toEqual(stored?.deletedDate);
    });

    it('should leave an already soft-deleted document unchanged', async () => {
      const { deletedMesocycle } = await insertLiveAndDeletedMesocycles();
      const firstDeletion = await getStoredIncludingDeleted(deletedMesocycle._id);

      const result = await repo.deleteOne(deletedMesocycle._id);

      const secondDeletion = await getStoredIncludingDeleted(deletedMesocycle._id);
      expect(result.deletedCount).toBe(0);
      expect(secondDeletion?.deletedDate).toEqual(firstDeletion?.deletedDate);
    });

    it('should remove an already soft-deleted document when isHardDelete is set', async () => {
      const { deletedMesocycle } = await insertLiveAndDeletedMesocycles();

      const result = await repo.deleteOne(deletedMesocycle._id, undefined, true);

      expect(result.deletedCount).toBe(1);
      expect(await getStoredIncludingDeleted(deletedMesocycle._id)).toBeUndefined();
    });
  });

  describe('deleteList', () => {
    it('should soft-delete every listed document', async () => {
      const testUser = await workoutTestUtil.insertUser(userPrefix);
      const mesocycle1 = await workoutTestUtil.insertMesocycle({ userId: testUser._id });
      const mesocycle2 = await workoutTestUtil.insertMesocycle({ userId: testUser._id });

      const result = await repo.deleteList([mesocycle1._id, mesocycle2._id]);

      const stored = await repo.getListWithFilterIncludingDeleted({ userId: testUser._id });
      expect(result.deletedCount).toBe(2);
      expect(stored).toHaveLength(2);
      stored.forEach((doc) => {
        expect(doc.deletedDate).toBeInstanceOf(Date);
      });
    });

    it('should remove live and soft-deleted documents when isHardDelete is set', async () => {
      const { testUser, liveMesocycle, deletedMesocycle } = await insertLiveAndDeletedMesocycles();

      const result = await repo.deleteList(
        [liveMesocycle._id, deletedMesocycle._id],
        undefined,
        true
      );

      const stored = await repo.getListWithFilterIncludingDeleted({ userId: testUser._id });
      expect(result.deletedCount).toBe(2);
      expect(stored).toHaveLength(0);
    });
  });
});
