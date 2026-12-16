import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCeremonyPerformance = defineObject({
  apiName: "CeremonyPerformance",
  displayName: "Ceremony Performance",
  pluralDisplayName: "Ceremony Performances",
  description: "A performed covenant ceremony event within the Tamaki artificial organism, bound to consent and chigiri attestation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ceremonyCategory: str(),
    scheduledDate: ts(),
    actualDate: ts(),
    officiantId: str(),
    participantCount: int(),
    isConsentVerified: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCeremonyAttestation = defineObject({
  apiName: "CeremonyAttestation",
  displayName: "Ceremony Attestation",
  pluralDisplayName: "Ceremony Attestations",
  description: "A cryptographic attestation record binding ceremony performance to chigiri covenant and community witness verification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    attestationType: str(),
    signedAt: ts(),
    isVerified: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCeremonyRecognition = defineObject({
  apiName: "CeremonyRecognition",
  displayName: "Ceremony Recognition",
  pluralDisplayName: "Ceremony Recognitions",
  description: "A recognition record for a completed ceremony, tracking internal covenant status without conferring state-recognized standing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    recognitionLevel: str(),
    recognizedAt: ts(),
    isStateRecognized: bool(),
    recognitionScore: dbl(),
    reviewStatus: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSeasonalCeremonyCalendar = defineObject({
  apiName: "SeasonalCeremonyCalendar",
  displayName: "Seasonal Ceremony Calendar",
  pluralDisplayName: "Seasonal Ceremony Calendars",
  description: "A calendar entry mapping seasonal ceremony scheduling windows within the covenant ceremony substrate.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    seasonName: str(),
    windowStart: ts(),
    windowEnd: ts(),
    maxCeremonies: int(),
    isBookingOpen: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSilenMusubiReview = defineObject({
  apiName: "SilenMusubiReview",
  displayName: "Silen Musubi Review",
  pluralDisplayName: "Silen Musubi Reviews",
  description: "A review record for silen (silent) musubi ceremonies requiring community witness attestation and consent-bound evaluation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reviewType: str(),
    reviewerId: str(),
    reviewDate: ts(),
    findingsDigest: str(),
    isApproved: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSocialAnnouncement = defineObject({
  apiName: "SocialAnnouncement",
  displayName: "Social Announcement",
  pluralDisplayName: "Social Announcements",
  description: "A social post record for publicly announcing ceremony outcomes, governed by consent and egress policies.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    announcementType: str(),
    publishedAt: ts(),
    consentToken: str(),
    isArchived: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkHasCeremonyAttestation = defineLink({
  apiName: "hasCeremonyAttestation",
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

export const linkHasCeremonyRecognition = defineLink({
  apiName: "hasCeremonyRecognition",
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

export const linkScheduledInCalendar = defineLink({
  apiName: "scheduledInCalendar",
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
      apiName: "calendarEntry",
      displayName: "calendarEntry",
      pluralDisplayName: "calendarEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReviewedUnder = defineLink({
  apiName: "reviewedUnder",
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

export const linkAnnouncedVia = defineLink({
  apiName: "announcedVia",
  one: {
    object: objCeremonyRecognition,
    metadata: {
      apiName: "announcements",
      displayName: "announcements",
      pluralDisplayName: "announcements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSocialAnnouncement,
    metadata: {
      apiName: "recognition",
      displayName: "recognition",
      pluralDisplayName: "recognition",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "musubiCovenantCeremonyToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "musubiCovenantCeremonyGovernedRecords",
      displayName: "musubiCovenantCeremonyGovernedRecords",
      pluralDisplayName: "musubiCovenantCeremonyGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCeremonyPerformance,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "musubiCovenantCeremonyToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "musubiCovenantCeremonyDomainItems",
      displayName: "musubiCovenantCeremonyDomainItems",
      pluralDisplayName: "musubiCovenantCeremonyDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCeremonyPerformance,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionPerformCeremony = defineCreateObjectAction({
  objectType: objCeremonyPerformance,
  apiName: "perform-ceremony",
  displayName: "Perform Ceremony",
  description: "Record a new ceremony performance event, verifying participant consent and scheduling against the seasonal calendar.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ceremonyCategory: reqStr(),
    scheduledDate: reqTs(),
    actualDate: reqTs(),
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
  description: "Submit a cryptographic attestation (officiant, communityWitness, or ceremonyPerformance) bound to a ceremony performance record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    attestationType: reqStr(),
    signedAt: reqTs(),
    isVerified: reqBool(),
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
  description: "Grant internal covenant recognition to a completed ceremony performance, contingent on attestation completeness.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    recognitionLevel: reqStr(),
    recognizedAt: reqTs(),
    isStateRecognized: reqBool(),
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
  description: "Initiate or complete a silen musubi review for a ceremony performance requiring silent community witness evaluation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reviewType: reqStr(),
    reviewerId: reqStr(),
    reviewDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishSocialAnnouncement = defineCreateObjectAction({
  objectType: objSocialAnnouncement,
  apiName: "publish-social-announcement",
  displayName: "Publish Social Announcement",
  description: "Publish a social announcement for a ceremony recognition, gated by consent token and egress policy checks.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    announcementType: reqStr(),
    publishedAt: reqTs(),
    consentToken: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
