import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CeremonyAttestation } from './CeremonyAttestation.js';
import type { SeasonalCeremonyCalendar } from './SeasonalCeremonyCalendar.js';
import type { SilenMusubiReview } from './SilenMusubiReview.js';
import type { CeremonyRecognition } from './CeremonyRecognition.js';
import type { SocialPost } from './SocialPost.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace CeremonyPerformance {
  export type PropertyKeys =
    | 'ceremonyCategory'
    | 'consentObtained'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'officiatingActorDid'
    | 'performanceTimestamp'
    | 'seasonalWindow'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly attestations: CeremonyAttestation.ObjectSet;
    readonly ceremonies: SeasonalCeremonyCalendar.ObjectSet;
    readonly recognitions: CeremonyRecognition.ObjectSet;
    readonly reviews: SilenMusubiReview.ObjectSet;
    readonly socialPosts: SocialPost.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CeremonyCategory'
     */
    readonly ceremonyCategory: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ConsentObtained'
     */
    readonly consentObtained: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OfficiatingActorDid'
     */
    readonly officiatingActorDid: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PerformanceTimestamp'
     */
    readonly performanceTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SeasonalWindow'
     */
    readonly seasonalWindow: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<CeremonyPerformance, CeremonyPerformance.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CeremonyPerformance.Props = keyof CeremonyPerformance.Props,
  > = $Osdk.Instance<CeremonyPerformance, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CeremonyPerformance.Props = keyof CeremonyPerformance.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CeremonyPerformance extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CeremonyPerformance';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CeremonyPerformance.ObjectSet;
    props: CeremonyPerformance.Props;
    linksType: CeremonyPerformance.Links;
    strictProps: CeremonyPerformance.StrictProps;
    requiredProps: 'entityId';
    apiName: 'CeremonyPerformance';
    description: 'A performed covenant ceremony instance within the Tamaki artificial organism, bound to per-party consent and chigiri/Council attestations.';
    displayName: 'Ceremony Performance';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      attestations: $ObjectMetadata.Link<CeremonyAttestation, true>;
      ceremonies: $ObjectMetadata.Link<SeasonalCeremonyCalendar, true>;
      recognitions: $ObjectMetadata.Link<CeremonyRecognition, true>;
      reviews: $ObjectMetadata.Link<SilenMusubiReview, true>;
      socialPosts: $ObjectMetadata.Link<SocialPost, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CeremonyCategory'
       */
      ceremonyCategory: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConsentObtained'
       */
      consentObtained: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OfficiatingActorDid'
       */
      officiatingActorDid: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PerformanceTimestamp'
       */
      performanceTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SeasonalWindow'
       */
      seasonalWindow: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.CeremonyPerformance';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const CeremonyPerformance = {
  type: 'object',
  apiName: 'CeremonyPerformance',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CeremonyPerformance',
  },
} satisfies CeremonyPerformance & { internalDoNotUseMetadata: { rid: string } } as CeremonyPerformance;
