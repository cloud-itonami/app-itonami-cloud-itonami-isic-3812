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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-3812 under ADR-2608130100 and ADR-0093.",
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

export const objWasteIntakeRecord = defineObject({
  apiName: "WasteIntakeRecord",
  displayName: "Waste Intake Record",
  pluralDisplayName: "Waste Intake Records",
  description: "A registered intake event for hazardous waste submitted by a facility or individual, capturing identity, material description, and initial classification request.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    submitterId: str(),
    materialDescription: str(),
    estimatedVolumeLiters: dbl(),
    intakeTimestamp: ts(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWasteClassification = defineObject({
  apiName: "WasteClassification",
  displayName: "Waste Classification",
  pluralDisplayName: "Waste Classifications",
  description: "The hazardous waste classification assigned to an intake, determining handling requirements, permit scope, and transport rules.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    hazardClassCode: str(),
    riskLevel: str(),
    classificationTimestamp: ts(),
    requiresSpecialHandling: bool(),
    permitScopeRequired: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCollectionMission = defineObject({
  apiName: "CollectionMission",
  displayName: "Collection Mission",
  pluralDisplayName: "Collection Missions",
  description: "A robotics-assisted collection or transport mission dispatched to handle classified hazardous waste, with telemetry and actor-proposed actions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    robotUnitId: str(),
    missionStatus: str(),
    dispatchTimestamp: ts(),
    telemetryFrequencyHz: int(),
    containmentVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objChainOfCustodyEntry = defineObject({
  apiName: "ChainOfCustodyEntry",
  displayName: "Chain of Custody Entry",
  pluralDisplayName: "Chain of Custody Entrys",
  description: "An immutable ledger entry recording custody transfer, handling, or treatment of hazardous waste material.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    custodianId: str(),
    transferType: str(),
    entryTimestamp: ts(),
    manifestReference: str(),
    isTamperEvident: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHazardousWasteGovernor = defineObject({
  apiName: "HazardousWasteGovernor",
  displayName: "Hazardous Waste Governor",
  pluralDisplayName: "Hazardous Waste Governors",
  description: "The governance entity that gates high-risk and safety-critical actions, requiring human sign-off before any transport without verified manifest or treatment outside permit scope.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    governorLevel: str(),
    signOffRequired: bool(),
    lastPolicyUpdate: ts(),
    activePolicyCount: int(),
    isEnforcementActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTreatmentPermit = defineObject({
  apiName: "TreatmentPermit",
  displayName: "Treatment Permit",
  pluralDisplayName: "Treatment Permits",
  description: "A verified permit defining the scope of authorized treatment operations for specific hazardous waste classes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    permitScopeCode: str(),
    issuingAuthority: str(),
    validFrom: ts(),
    validUntil: ts(),
    isRevoked: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkClassifiedAsWaste = defineLink({
  apiName: "classifiedAsWaste",
  one: {
    object: objWasteIntakeRecord,
    metadata: {
      apiName: "intakeRecords",
      displayName: "intakeRecords",
      pluralDisplayName: "intakeRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWasteClassification,
    metadata: {
      apiName: "classification",
      displayName: "classification",
      pluralDisplayName: "classification",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAssignedToMission = defineLink({
  apiName: "assignedToMission",
  one: {
    object: objWasteClassification,
    metadata: {
      apiName: "classifications",
      displayName: "classifications",
      pluralDisplayName: "classifications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCollectionMission,
    metadata: {
      apiName: "missions",
      displayName: "missions",
      pluralDisplayName: "missions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCustodyRecordedFor = defineLink({
  apiName: "custodyRecordedFor",
  one: {
    object: objCollectionMission,
    metadata: {
      apiName: "missions",
      displayName: "missions",
      pluralDisplayName: "missions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objChainOfCustodyEntry,
    metadata: {
      apiName: "custodyEntries",
      displayName: "custodyEntries",
      pluralDisplayName: "custodyEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernedByWasteGovernor = defineLink({
  apiName: "governedByWasteGovernor",
  one: {
    object: objCollectionMission,
    metadata: {
      apiName: "missionsViaGovernedByWasteGovernor",
      displayName: "missionsViaGovernedByWasteGovernor",
      pluralDisplayName: "missionsViaGovernedByWasteGovernor",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHazardousWasteGovernor,
    metadata: {
      apiName: "governor",
      displayName: "governor",
      pluralDisplayName: "governor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCoveredByPermit = defineLink({
  apiName: "coveredByPermit",
  one: {
    object: objWasteClassification,
    metadata: {
      apiName: "classificationsViaCoveredByPermit",
      displayName: "classificationsViaCoveredByPermit",
      pluralDisplayName: "classificationsViaCoveredByPermit",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTreatmentPermit,
    metadata: {
      apiName: "permits",
      displayName: "permits",
      pluralDisplayName: "permits",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterWasteIntake = defineCreateObjectAction({
  objectType: objWasteIntakeRecord,
  apiName: "register-waste-intake",
  displayName: "Register Waste Intake",
  description: "Registers a new hazardous waste intake event with material description, volume estimate, and submitter identity verification request.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    submitterId: reqStr(),
    materialDescription: reqStr(),
    estimatedVolumeLiters: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionClassifyWasteMaterial = defineCreateObjectAction({
  objectType: objWasteClassification,
  apiName: "classify-waste-material",
  displayName: "Classify Waste Material",
  description: "Assigns a hazard class code and risk level to an intake record, determining handling requirements and whether special treatment permits are needed.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    hazardClassCode: reqStr(),
    riskLevel: reqStr(),
    classificationTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchCollectionMission = defineCreateObjectAction({
  objectType: objCollectionMission,
  apiName: "dispatch-collection-mission",
  displayName: "Dispatch Collection Mission",
  description: "Proposes a robotics-assisted collection or transport mission for classified waste, requiring governor approval for high-risk or safety-critical operations.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    robotUnitId: reqStr(),
    missionStatus: reqStr(),
    dispatchTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordCustodyTransfer = defineCreateObjectAction({
  objectType: objChainOfCustodyEntry,
  apiName: "record-custody-transfer",
  displayName: "Record Custody Transfer",
  description: "Appends an immutable chain-of-custody entry documenting a custody transfer event with manifest reference and tamper-evident verification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    custodianId: reqStr(),
    transferType: reqStr(),
    entryTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveGovernorSignoff = defineCreateObjectAction({
  objectType: objHazardousWasteGovernor,
  apiName: "approve-governor-signoff",
  displayName: "Approve Governor Sign-Off",
  description: "Records a human sign-off approval for a high-risk or safety-critical action gated by the Hazardous Waste Governor.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    governorLevel: reqStr(),
    signOffRequired: reqBool(),
    lastPolicyUpdate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRevokeTreatmentPermit = defineCreateObjectAction({
  objectType: objTreatmentPermit,
  apiName: "revoke-treatment-permit",
  displayName: "Revoke Treatment Permit",
  description: "Revokes an active treatment permit, blocking any further treatment operations under that permit scope.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    permitScopeCode: reqStr(),
    issuingAuthority: reqStr(),
    validFrom: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
