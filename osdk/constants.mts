export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-3812" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-381-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.hazardouswastecollection" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic3812" as const;
export const ONTOLOGY_DISPLAY_NAME = "Hazardous Waste Collection Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 3812 community hazardous waste collection covering waste intake, classification, robotics-assisted transport missions, and chain-of-custody reporting under a Hazardous Waste Go" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/hazardous-waste-collection-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "WasteIntakeRecord": "entityId",
  "WasteClassification": "entityId",
  "CollectionMission": "entityId",
  "ChainOfCustodyEntry": "entityId",
  "HazardousWasteGovernor": "entityId",
  "TreatmentPermit": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-waste-intake": {
    "objectType": "WasteIntakeRecord",
    "primaryKey": "entityId"
  },
  "classify-waste-material": {
    "objectType": "WasteClassification",
    "primaryKey": "entityId"
  },
  "dispatch-collection-mission": {
    "objectType": "CollectionMission",
    "primaryKey": "entityId"
  },
  "record-custody-transfer": {
    "objectType": "ChainOfCustodyEntry",
    "primaryKey": "entityId"
  },
  "approve-governor-signoff": {
    "objectType": "HazardousWasteGovernor",
    "primaryKey": "entityId"
  },
  "revoke-treatment-permit": {
    "objectType": "TreatmentPermit",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
