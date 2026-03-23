import { ChemicalEntity } from "@/types/core";

export const mockChemicals: Record<string, ChemicalEntity> = {
  "2244": {
    id: "2244",
    identifiers: {
      iupacName: "2-acetoxybenzoic acid",
      commonNames: ["Aspirin", "Acetylsalicylic acid"],
      formula: "C9H8O4",
      smiles: {
        canonical: "CC(=O)OC1=CC=CC=C1C(=O)O",
        isomeric: "CC(=O)OC1=CC=CC=C1C(=O)O",
      },
      inchi: "InChI=1S/C9H8O4/c1-6(10)13-8-5-3-2-4-7(8)9(11)12/h2-5H,1H3,(H,11,12)",
      inchikey: "BSYNRYMUTXBXSQ-UHFFFAOYSA-N",
      casNumbers: ["50-78-2"],
    },
    properties: {
      molecularWeight: 180.16,
      exactMass: 180.04225873,
      charge: 0,
      complexity: 257,
    },
    safety: {
      ghsPictograms: ["Exclamation Mark"],
      signalWord: "Warning",
      hazardStatements: ["H302: Harmful if swallowed"],
    },
    metadata: {
      source: "Mock",
      lastUpdated: new Date().toISOString(),
    },
  },
};

// 模拟延迟获取数据
export async function getChemicalMock(id: string): Promise<ChemicalEntity | null> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockChemicals[id] || null);
    }, 1000); // 模拟 1 秒延迟
  });
}

// 模拟搜索
export async function searchChemicalsMock(query: string): Promise<ChemicalEntity[]> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const q = query.toLowerCase();
      const results = Object.values(mockChemicals).filter((chem) => 
        chem.identifiers.commonNames.some(name => name.toLowerCase().includes(q)) ||
        chem.identifiers.iupacName.toLowerCase().includes(q) ||
        chem.identifiers.formula.toLowerCase().includes(q)
      );
      resolve(results);
    }, 800);
  });
}
