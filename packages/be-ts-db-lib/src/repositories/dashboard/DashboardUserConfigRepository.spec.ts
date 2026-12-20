import { DashboardUserConfigSchema, UserSchema } from '@aneuhold/core-ts-db-lib';
import { describe, expect, it } from 'vitest';
import { getTestUserName } from '../../../test-util/testsUtil.js';
import UserRepository from '../common/UserRepository.js';
import DashboardUserConfigRepository from './DashboardUserConfigRepository.js';

const userRepo = UserRepository.getRepo();
const configRepo = DashboardUserConfigRepository.getRepo();

describe('Create operations', () => {
  it('can create a new user config', async () => {
    // User configs are created automatically when a new user is created
    const newUser = await createNewTestUser();
    const newConfig = await configRepo.get({ userId: newUser._id });
    expect(newConfig).toBeTruthy();
    if (!newConfig) {
      return;
    }
  });

  it('adds the user to collaborator configs when insertManyIfAbsent inserts a config', async () => {
    const newUser = await createNewTestUser();
    const collaborator = await createNewTestUser();
    const autoCreatedConfig = await configRepo.get({ userId: newUser._id });
    if (autoCreatedConfig) {
      await configRepo.deleteOne(autoCreatedConfig._id);
    }
    const newConfig = DashboardUserConfigSchema.parse({
      userId: newUser._id,
      collaborators: [collaborator._id]
    });

    const result = await configRepo.insertManyIfAbsent([newConfig]);

    expect(result.map((doc) => doc._id)).toEqual([newConfig._id]);
    const collaboratorConfig = await configRepo.get({ userId: collaborator._id });
    expect(collaboratorConfig?.collaborators).toContain(newUser._id);
  });
});

describe('Update operations', () => {
  it('can update an existing user config', async () => {
    const newUser = await createNewTestUser();
    const newConfig = await configRepo.get({ userId: newUser._id });
    expect(newConfig).toBeTruthy();
    if (!newConfig) {
      return;
    }

    newConfig.enableDevMode = true;
    await configRepo.updateOne(newConfig);
    const updatedConfig = await configRepo.get({ _id: newConfig._id });
    expect(updatedConfig?.enableDevMode).toBe(true);
  });

  it('can add collaborators to an existing user config', async () => {
    const newUser = await createNewTestUser();
    const newConfig = await configRepo.get({ userId: newUser._id });
    expect(newConfig).toBeTruthy();
    if (!newConfig) {
      return;
    }

    const newCollaborator = await createNewTestUser();
    newConfig.collaborators.push(newCollaborator._id);
    await configRepo.updateOne(newConfig);
    let updatedConfig = await configRepo.get({ _id: newConfig._id });
    expect(updatedConfig?.collaborators).toContain(newCollaborator._id);

    await userRepo.deleteOne(newCollaborator._id);
    // Ensure the collaborator is deleted automatically when the user is deleted
    updatedConfig = await configRepo.get({ _id: newConfig._id });
    expect(updatedConfig?.collaborators).not.toContain(newCollaborator._id);
  });

  /**
   * Pretty huge test that ensures the full range of functionality is there
   * for collaborators.
   */
  it('correctly updates the collaborators for groups of users', async () => {
    const newUser1 = await createNewTestUser();
    const newConfig1 = await configRepo.get({ userId: newUser1._id });
    expect(newConfig1).toBeTruthy();
    if (!newConfig1) {
      return;
    }

    const newUser2 = await createNewTestUser();
    const newConfig2 = await configRepo.get({ userId: newUser2._id });
    expect(newConfig2).toBeTruthy();
    if (!newConfig2) {
      return;
    }

    const newUser3 = await createNewTestUser();
    const newConfig3 = await configRepo.get({ userId: newUser3._id });
    expect(newConfig3).toBeTruthy();
    if (!newConfig3) {
      return;
    }

    newConfig1.collaborators.push(newUser2._id);
    const updateResult1 = await configRepo.updateOne(newConfig1);
    expect(updateResult1).toBeTruthy();
    let updatedConfig2 = await configRepo.get({ _id: newConfig2._id });
    expect(updatedConfig2?.collaborators).toContain(newUser1._id);

    newConfig3.collaborators.push(newUser1._id, newUser2._id);
    let updateResult3 = await configRepo.updateOne(newConfig3);
    expect(updateResult3).toBeTruthy();
    let updatedConfig1 = await configRepo.get({ _id: newConfig1._id });
    expect(updatedConfig1?.collaborators).toContain(newUser3._id);
    expect(updatedConfig1?.collaborators).toContain(newUser2._id);

    newConfig3.collaborators = [];
    updateResult3 = await configRepo.updateOne(newConfig3);
    expect(updateResult3).toBeTruthy();
    updatedConfig1 = await configRepo.get({ _id: newConfig1._id });
    expect(updatedConfig1?.collaborators).toContainEqual(newUser2._id);
    expect(updatedConfig1?.collaborators).not.toContain(newUser3._id);
    updatedConfig2 = await configRepo.get({ _id: newConfig2._id });
    expect(updatedConfig2?.collaborators).toContainEqual(newUser1._id);
    expect(updatedConfig2?.collaborators).not.toContain(newUser3._id);
  }, 10000);
});

describe('Lifecycle with User', () => {
  it('deletes the user config when the associated user is deleted', async () => {
    const newUser = await createNewTestUser();

    const userConfigBefore = await configRepo.get({ userId: newUser._id });
    expect(userConfigBefore).toBeTruthy();

    await userRepo.deleteOne(newUser._id);

    const userConfigAfter = await configRepo.get({ userId: newUser._id });
    expect(userConfigAfter).toBeNull();
  });
});

/**
 * Create a new test user
 *
 * @returns The new user
 */
async function createNewTestUser() {
  const newUser = UserSchema.parse({
    userName: getTestUserName(`userconfigtest`)
  });
  newUser.projectAccess.dashboard = true;
  const insertResult = await userRepo.insertNew(newUser);
  expect(insertResult).toBeTruthy();
  return newUser;
}
