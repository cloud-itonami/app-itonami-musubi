import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-musubi under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCeremonyPerformance = defineObject({
  apiName: "CeremonyPerformance",
  displayName: "Ceremony Performance",
  pluralDisplayName: "Ceremony Performances",
  description: "A performed covenant ceremony instance within the Tamaki artificial organism, bound to per-party consent and chigiri/Council attestations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ceremonyCategory: str(),
    performanceTimestamp: ts(),
    consentObtained: bool(),
    officiatingActorDid: str(),
    seasonalWindow: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCeremonyAttestation = defineObject({
  apiName: "CeremonyAttestation",
  displayName: "Ceremony Attestation",
  pluralDisplayName: "Ceremony Attestations",
  description: "A signed attestation record (Lexicon-validated) for a ceremony performance, covering officiant, community witness, or performance attestation types.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    attestationType: str(),
    signerDid: str(),
    signedAt: ts(),
    lexiconVersion: str(),
    verified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSeasonalCeremonyCalendar = defineObject({
  apiName: "SeasonalCeremonyCalendar",
  displayName: "Seasonal Ceremony Calendar",
  pluralDisplayName: "Seasonal Ceremony Calendars",
  description: "A seasonal calendar entry defining when and where covenant ceremonies may be scheduled within the Tamaki organism.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    seasonName: str(),
    windowStart: ts(),
    windowEnd: ts(),
    eligibleCeremonies: str(),
    capacityLimit: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSilenMusubiReview = defineObject({
  apiName: "SilenMusubiReview",
  displayName: "Silen Musubi Review",
  pluralDisplayName: "Silen Musubi Reviews",
  description: "A governance review record for a ceremony performance, evaluating charter compliance, consent integrity, and attestation completeness.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reviewStatus: str(),
    reviewerDid: str(),
    reviewTimestamp: ts(),
    charterCompliant: bool(),
    findingsSummary: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCeremonyRecognition = defineObject({
  apiName: "CeremonyRecognition",
  displayName: "Ceremony Recognition",
  pluralDisplayName: "Ceremony Recognitions",
  description: "A registry entry tracking whether a ceremony performance has received recognition status within the musubi substrate (non-state-recognized).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    recognitionLevel: str(),
    recognizedAt: ts(),
    recognitionBasis: str(),
    registrySeed: str(),
    active: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSocialPost = defineObject({
  apiName: "SocialPost",
  displayName: "Social Post",
  pluralDisplayName: "Social Posts",
  description: "A social communication artifact within the musubi substrate, managed via the social cell state machine for community-facing ceremony announcements.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    postState: str(),
    contentHash: str(),
    publishedAt: ts(),
    relatedCeremonyId: str(),
    visibilityScope: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCeremonyHasAttestations = defineLink({
  apiName: "ceremonyHasAttestations",
  one: {
    object: objCeremonyPerformance,
    metadata: {
      apiName: "attestations",
      displayName: "attestations",
      pluralDisplayName: "attestations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCeremonyAttestation,
    metadata: {
      apiName: "ceremonyPerformance",
      displayName: "ceremonyPerformance",
      pluralDisplayName: "ceremonyPerformance",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCeremonyScheduledIn = defineLink({
  apiName: "ceremonyScheduledIn",
  one: {
    object: objCeremonyPerformance,
    metadata: {
      apiName: "ceremonies",
      displayName: "ceremonies",
      pluralDisplayName: "ceremonies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSeasonalCeremonyCalendar,
    metadata: {
      apiName: "seasonalWindow",
      displayName: "seasonalWindow",
      pluralDisplayName: "seasonalWindow",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCeremonyReviewedBy = defineLink({
  apiName: "ceremonyReviewedBy",
  one: {
    object: objCeremonyPerformance,
    metadata: {
      apiName: "reviews",
      displayName: "reviews",
      pluralDisplayName: "reviews",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSilenMusubiReview,
    metadata: {
      apiName: "ceremonyPerformance",
      displayName: "ceremonyPerformance",
      pluralDisplayName: "ceremonyPerformance",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCeremonyRecognizedAs = defineLink({
  apiName: "ceremonyRecognizedAs",
  one: {
    object: objCeremonyPerformance,
    metadata: {
      apiName: "recognitions",
      displayName: "recognitions",
      pluralDisplayName: "recognitions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCeremonyRecognition,
    metadata: {
      apiName: "ceremonyPerformance",
      displayName: "ceremonyPerformance",
      pluralDisplayName: "ceremonyPerformance",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCeremonyAnnouncedVia = defineLink({
  apiName: "ceremonyAnnouncedVia",
  one: {
    object: objCeremonyPerformance,
    metadata: {
      apiName: "socialPosts",
      displayName: "socialPosts",
      pluralDisplayName: "socialPosts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSocialPost,
    metadata: {
      apiName: "ceremonyPerformance",
      displayName: "ceremonyPerformance",
      pluralDisplayName: "ceremonyPerformance",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionPerformCeremony = defineCreateObjectAction({
  objectType: objCeremonyPerformance,
  apiName: "perform-ceremony",
  displayName: "Perform Ceremony",
  description: "Create and record a new covenant ceremony performance, enforcing per-party consent and seasonal calendar eligibility.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ceremonyCategory: reqStr(),
    performanceTimestamp: reqTs(),
    consentObtained: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitAttestation = defineCreateObjectAction({
  objectType: objCeremonyAttestation,
  apiName: "submit-attestation",
  displayName: "Submit Attestation",
  description: "Record a signed attestation (officiant, community witness, or performance) against an existing ceremony performance.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    attestationType: reqStr(),
    signerDid: reqStr(),
    signedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConductSilenReview = defineCreateObjectAction({
  objectType: objSilenMusubiReview,
  apiName: "conduct-silen-review",
  displayName: "Conduct Silen Review",
  description: "Initiate or complete a governance review of a ceremony performance for charter compliance and attestation completeness.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reviewStatus: reqStr(),
    reviewerDid: reqStr(),
    reviewTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGrantRecognition = defineCreateObjectAction({
  objectType: objCeremonyRecognition,
  apiName: "grant-recognition",
  displayName: "Grant Recognition",
  description: "Assign recognition status to a ceremony performance based on review outcomes and registry seed criteria.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    recognitionLevel: reqStr(),
    recognizedAt: reqTs(),
    recognitionBasis: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishSocialAnnouncement = defineCreateObjectAction({
  objectType: objSocialPost,
  apiName: "publish-social-announcement",
  displayName: "Publish Social Announcement",
  description: "Transition a social post through the state machine to published state for community-facing ceremony communication.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    postState: reqStr(),
    contentHash: reqStr(),
    publishedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
