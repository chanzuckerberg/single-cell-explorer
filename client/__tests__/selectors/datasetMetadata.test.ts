import { expect, test } from "@playwright/test";
import type { RootState } from "../../src/reducers";
import { selectOrganismOntologyTermId } from "../../src/selectors/datasetMetadata";

const { describe } = test;

const HUMAN = "NCBITaxon:9606";
const MOUSE = "NCBITaxon:10090";

function buildState(
  datasetId: string,
  datasets: { id: string; organism?: string }[]
): RootState {
  return {
    datasetMetadata: {
      loading: false,
      error: null,
      portalUrl: null,
      datasetMetadata: {
        dataset_id: datasetId,
        collection_datasets: datasets.map(({ id, organism }) => ({
          id,
          organism: organism
            ? [{ label: organism, ontology_term_id: organism }]
            : undefined,
        })),
      },
    },
  } as unknown as RootState;
}

describe("selectOrganismOntologyTermId", () => {
  test("uses the organism of the dataset being viewed, not the first in the collection", () => {
    const state = buildState("mouse-atac", [
      { id: "human-rna", organism: HUMAN },
      { id: "mouse-rna", organism: MOUSE },
      { id: "mouse-atac", organism: MOUSE },
    ]);
    expect(selectOrganismOntologyTermId(state)).toBe(MOUSE);
  });

  test("returns the organism when the current dataset is first", () => {
    const state = buildState("human-rna", [
      { id: "human-rna", organism: HUMAN },
      { id: "mouse-atac", organism: MOUSE },
    ]);
    expect(selectOrganismOntologyTermId(state)).toBe(HUMAN);
  });

  test("falls back to the first dataset when the current dataset is not listed", () => {
    const state = buildState("missing", [
      { id: "human-rna", organism: HUMAN },
      { id: "mouse-atac", organism: MOUSE },
    ]);
    expect(selectOrganismOntologyTermId(state)).toBe(HUMAN);
  });

  test("returns undefined when metadata is not loaded", () => {
    const state = {
      datasetMetadata: {
        loading: true,
        error: null,
        portalUrl: null,
        datasetMetadata: null,
      },
    } as unknown as RootState;
    expect(selectOrganismOntologyTermId(state)).toBeUndefined();
  });
});
