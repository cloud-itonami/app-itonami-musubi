import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishSocialAnnouncement {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    contentHash: {
      displayName: 'ContentHash';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    postState: {
      displayName: 'PostState';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    publishedAt: {
      displayName: 'PublishedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    relatedCeremonyId: {
      displayName: 'RelatedCeremonyId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    visibilityScope: {
      displayName: 'VisibilityScope';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Transition a social post through the state machine to published state for community-facing ceremony communication.
   */
  export interface Params {
    readonly contentHash: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly postState: ActionParam.PrimitiveType<'string'>;

    readonly publishedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly relatedCeremonyId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly visibilityScope?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Transition a social post through the state machine to published state for community-facing ceremony communication.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishSocialAnnouncement.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishSocialAnnouncement.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Transition a social post through the state machine to published state for community-facing ceremony communication.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} contentHash
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} postState
 * @param {ActionParam.PrimitiveType<"timestamp">} publishedAt
 * @param {ActionParam.PrimitiveType<"string">} [relatedCeremonyId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [visibilityScope]
 */
export interface publishSocialAnnouncement extends ActionDefinition<publishSocialAnnouncement.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishSocialAnnouncement';
    description: 'Transition a social post through the state machine to published state for community-facing ceremony communication.';
    displayName: 'Publish Social Announcement';
    modifiedEntities: {
      SocialPost: {
        created: true;
        modified: false;
      };
    };
    parameters: publishSocialAnnouncement.ParamsDefinition;
    rid: 'ri.action.publish-social-announcement';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-social-announcement';

    signatures: publishSocialAnnouncement.Signatures;
  };
  apiName: 'publishSocialAnnouncement';
  type: 'action';
  unsanitizedApiName: 'publish-social-announcement';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishSocialAnnouncement: publishSocialAnnouncement = {
  apiName: 'publishSocialAnnouncement',
  type: 'action',
  unsanitizedApiName: 'publish-social-announcement',
  osdkMetadata: $osdkMetadata,
};
