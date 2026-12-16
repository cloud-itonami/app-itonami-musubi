<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-musubi — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-musubi-v1`
- **Display Name**: Musubi Covenant Ceremony Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `musubiCovenantCeremonyToRepositoryAnchor` -> `gov.RepositoryAnchor`, `musubiCovenantCeremonyToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 4 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `CeremonyPerformance` (PK: `entityId`) — A performed covenant ceremony event within the Tamaki artificial organism, bound to consent and chigiri attestation.
- `CeremonyAttestation` (PK: `entityId`) — A cryptographic attestation record binding ceremony performance to chigiri covenant and community witness verification.
- `CeremonyRecognition` (PK: `entityId`) — A recognition record for a completed ceremony, tracking internal covenant status without conferring state-recognized standing.
- `SeasonalCeremonyCalendar` (PK: `entityId`) — A calendar entry mapping seasonal ceremony scheduling windows within the covenant ceremony substrate.
- `SilenMusubiReview` (PK: `entityId`) — A review record for silen (silent) musubi ceremonies requiring community witness attestation and consent-bound evaluation.
- `SocialAnnouncement` (PK: `entityId`) — A social post record for publicly announcing ceremony outcomes, governed by consent and egress policies.
