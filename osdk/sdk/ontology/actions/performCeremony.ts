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
    ceremonyCategory: {
      displayName: 'CeremonyCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    consentObtained: {
      displayName: 'ConsentObtained';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    officiatingActorDid: {
      displayName: 'OfficiatingActorDid';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    performanceTimestamp: {
      displayName: 'PerformanceTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    seasonalWindow: {
      displayName: 'SeasonalWindow';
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
  };

  /**
   * Create and record a new covenant ceremony performance, enforcing per-party consent and seasonal calendar eligibility.
   */
  export interface Params {
    readonly ceremonyCategory: ActionParam.PrimitiveType<'string'>;

    readonly consentObtained: ActionParam.PrimitiveType<'boolean'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly officiatingActorDid?: ActionParam.PrimitiveType<'string'> | null;

    readonly performanceTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly seasonalWindow?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create and record a new covenant ceremony performance, enforcing per-party consent and seasonal calendar eligibility.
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
 * Create and record a new covenant ceremony performance, enforcing per-party consent and seasonal calendar eligibility.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} ceremonyCategory
 * @param {ActionParam.PrimitiveType<"boolean">} consentObtained
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [officiatingActorDid]
 * @param {ActionParam.PrimitiveType<"timestamp">} performanceTimestamp
 * @param {ActionParam.PrimitiveType<"string">} [seasonalWindow]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface performCeremony extends ActionDefinition<performCeremony.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'performCeremony';
    description: 'Create and record a new covenant ceremony performance, enforcing per-party consent and seasonal calendar eligibility.';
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
