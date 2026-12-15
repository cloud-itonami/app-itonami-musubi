import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace grantRecognition {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    active: {
      displayName: 'Active';
      multiplicity: false;
      nullable: true;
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
    recognitionBasis: {
      displayName: 'RecognitionBasis';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    recognitionLevel: {
      displayName: 'RecognitionLevel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    recognizedAt: {
      displayName: 'RecognizedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    registrySeed: {
      displayName: 'RegistrySeed';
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
   * Assign recognition status to a ceremony performance based on review outcomes and registry seed criteria.
   */
  export interface Params {
    readonly active?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly recognitionBasis: ActionParam.PrimitiveType<'string'>;

    readonly recognitionLevel: ActionParam.PrimitiveType<'string'>;

    readonly recognizedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly registrySeed?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Assign recognition status to a ceremony performance based on review outcomes and registry seed criteria.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: grantRecognition.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<grantRecognition.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Assign recognition status to a ceremony performance based on review outcomes and registry seed criteria.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [active]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} recognitionBasis
 * @param {ActionParam.PrimitiveType<"string">} recognitionLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} recognizedAt
 * @param {ActionParam.PrimitiveType<"string">} [registrySeed]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface grantRecognition extends ActionDefinition<grantRecognition.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'grantRecognition';
    description: 'Assign recognition status to a ceremony performance based on review outcomes and registry seed criteria.';
    displayName: 'Grant Recognition';
    modifiedEntities: {
      CeremonyRecognition: {
        created: true;
        modified: false;
      };
    };
    parameters: grantRecognition.ParamsDefinition;
    rid: 'ri.action.grant-recognition';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'grant-recognition';

    signatures: grantRecognition.Signatures;
  };
  apiName: 'grantRecognition';
  type: 'action';
  unsanitizedApiName: 'grant-recognition';
  osdkMetadata: typeof $osdkMetadata;
}

export const grantRecognition: grantRecognition = {
  apiName: 'grantRecognition',
  type: 'action',
  unsanitizedApiName: 'grant-recognition',
  osdkMetadata: $osdkMetadata,
};
