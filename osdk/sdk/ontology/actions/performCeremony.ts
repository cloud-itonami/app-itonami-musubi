import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace performCeremony {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actualDate: {
      displayName: 'ActualDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    ceremonyCategory: {
      displayName: 'CeremonyCategory';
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
    isConsentVerified: {
      displayName: 'IsConsentVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    officiantId: {
      displayName: 'OfficiantId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    participantCount: {
      displayName: 'ParticipantCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    scheduledDate: {
      displayName: 'ScheduledDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
  };

  /**
   * Record a new ceremony performance event, verifying participant consent and scheduling against the seasonal calendar.
   */
  export interface Params {
    readonly actualDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly ceremonyCategory: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isConsentVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly officiantId?: ActionParam.PrimitiveType<'string'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly participantCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly scheduledDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a new ceremony performance event, verifying participant consent and scheduling against the seasonal calendar.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: performCeremony.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<performCeremony.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a new ceremony performance event, verifying participant consent and scheduling against the seasonal calendar.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} actualDate
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} ceremonyCategory
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isConsentVerified]
 * @param {ActionParam.PrimitiveType<"string">} [officiantId]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"integer">} [participantCount]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} scheduledDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface performCeremony extends ActionDefinition<performCeremony.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'performCeremony';
    description: 'Record a new ceremony performance event, verifying participant consent and scheduling against the seasonal calendar.';
    displayName: 'Perform Ceremony';
    modifiedEntities: {
      CeremonyPerformance: {
        created: true;
        modified: false;
      };
    };
    parameters: performCeremony.ParamsDefinition;
    rid: 'ri.action.perform-ceremony';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'perform-ceremony';

    signatures: performCeremony.Signatures;
  };
  apiName: 'performCeremony';
  type: 'action';
  unsanitizedApiName: 'perform-ceremony';
  osdkMetadata: typeof $osdkMetadata;
}

export const performCeremony: performCeremony = {
  apiName: 'performCeremony',
  type: 'action',
  unsanitizedApiName: 'perform-ceremony',
  osdkMetadata: $osdkMetadata,
};
