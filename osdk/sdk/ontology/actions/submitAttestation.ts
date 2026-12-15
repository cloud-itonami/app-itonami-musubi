import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitAttestation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    attestationType: {
      displayName: 'AttestationType';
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
    lexiconVersion: {
      displayName: 'LexiconVersion';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    signedAt: {
      displayName: 'SignedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    signerDid: {
      displayName: 'SignerDid';
      multiplicity: false;
      nullable: false;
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
    verified: {
      displayName: 'Verified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
  };

  /**
   * Record a signed attestation (officiant, community witness, or performance) against an existing ceremony performance.
   */
  export interface Params {
    readonly attestationType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lexiconVersion?: ActionParam.PrimitiveType<'string'> | null;

    readonly signedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly signerDid: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verified?: ActionParam.PrimitiveType<'boolean'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a signed attestation (officiant, community witness, or performance) against an existing ceremony performance.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitAttestation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitAttestation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a signed attestation (officiant, community witness, or performance) against an existing ceremony performance.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} attestationType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [lexiconVersion]
 * @param {ActionParam.PrimitiveType<"timestamp">} signedAt
 * @param {ActionParam.PrimitiveType<"string">} signerDid
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"boolean">} [verified]
 */
export interface submitAttestation extends ActionDefinition<submitAttestation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitAttestation';
    description: 'Record a signed attestation (officiant, community witness, or performance) against an existing ceremony performance.';
    displayName: 'Submit Attestation';
    modifiedEntities: {
      CeremonyAttestation: {
        created: true;
        modified: false;
      };
    };
    parameters: submitAttestation.ParamsDefinition;
    rid: 'ri.action.submit-attestation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-attestation';

    signatures: submitAttestation.Signatures;
  };
  apiName: 'submitAttestation';
  type: 'action';
  unsanitizedApiName: 'submit-attestation';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitAttestation: submitAttestation = {
  apiName: 'submitAttestation',
  type: 'action',
  unsanitizedApiName: 'submit-attestation',
  osdkMetadata: $osdkMetadata,
};
