export interface ChemicalEntity {
  id: string;
  identifiers: Identifiers;
  properties: ChemicalProperties;
  safety: SafetyInfo;
  metadata: {
    source: "PubChem" | "ChemSpider" | "Mixed" | "Mock";
    lastUpdated: string;
  };
}

export interface Identifiers {
  iupacName: string;
  commonNames: string[];
  formula: string;
  smiles: {
    canonical: string;
    isomeric: string;
  };
  inchi: string;
  inchikey: string;
  casNumbers: string[];
}

export interface ChemicalProperties {
  molecularWeight: number;
  exactMass: number;
  charge: number;
  complexity: number;
}

export interface SafetyInfo {
  ghsPictograms: string[];
  signalWord: string;
  hazardStatements: string[];
}
