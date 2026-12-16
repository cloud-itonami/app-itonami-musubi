export const REPO_FULL_NAME = "cloud-itonami/app-itonami-musubi" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-musubi-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.musubicovenantceremony" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiMusubi" as const;
export const ONTOLOGY_DISPLAY_NAME = "Musubi Covenant Ceremony Ontology" as const;
export const ONTOLOGY_SUMMARY = "Non-profit religious-corp covenant ceremony performance substrate governing six ceremony categories with consent-bound attestation, recognition, and social announcement workflows." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "musubiCovenantCeremonyToRepositoryAnchor",
    "fromObject": "CeremonyPerformance",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "musubiCovenantCeremonyToCanonicalParent",
    "fromObject": "CeremonyPerformance",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 4 as const;
export const SDK_PACKAGE_NAME = "@itonami/musubi-covenant-ceremony-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CeremonyPerformance": "entityId",
  "CeremonyAttestation": "entityId",
  "CeremonyRecognition": "entityId",
  "SeasonalCeremonyCalendar": "entityId",
  "SilenMusubiReview": "entityId",
  "SocialAnnouncement": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "perform-ceremony": {
    "objectType": "CeremonyPerformance",
    "primaryKey": "entityId"
  },
  "submit-attestation": {
    "objectType": "CeremonyAttestation",
    "primaryKey": "entityId"
  },
  "grant-recognition": {
    "objectType": "CeremonyRecognition",
    "primaryKey": "entityId"
  },
  "conduct-silen-review": {
    "objectType": "SilenMusubiReview",
    "primaryKey": "entityId"
  },
  "publish-social-announcement": {
    "objectType": "SocialAnnouncement",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
