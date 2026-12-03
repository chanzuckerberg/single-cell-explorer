/**
 * Selectors for accessing and deriving values from datasetMetadata slice of store.
 */

// App dependencies
import { RootState } from "../reducers";
import { DatasetMetadataState } from "../reducers/datasetMetadata";

export const selectDatasetMetadata = (state: RootState): DatasetMetadataState =>
  state.datasetMetadata;

/**
 * Determine if seamless features are enabled.
 * @param state - root state of store.
 * @return True if both dataset metadata and Portal URL are defined.
 */
export const selectIsSeamlessEnabled = (state: RootState): boolean => {
  const datasetMetadata = selectDatasetMetadata(state);
  return Boolean(datasetMetadata.datasetMetadata && datasetMetadata.portalUrl);
};

/**
 * Organism of the dataset being viewed. A collection can mix organisms (e.g. human and mouse datasets), so
 * look up the current dataset by ID rather than assuming the first dataset in the collection. Falls back to
 * the first dataset only if the current dataset is not in the list (e.g. removed for exceeding the max cell
 * count).
 * @param state - root state of store.
 * @return Organism ontology term ID of the current dataset, if known.
 */
export const selectOrganismOntologyTermId = (
  state: RootState
): string | undefined => {
  const { datasetMetadata } = state.datasetMetadata;
  const datasets = datasetMetadata?.collection_datasets;
  const currentDataset =
    datasets?.find((dataset) => dataset.id === datasetMetadata?.dataset_id) ??
    datasets?.[0];
  return currentDataset?.organism?.[0]?.ontology_term_id;
};

export const selectIsDatasetMetadataLoaded = (state: RootState): boolean =>
  !state.datasetMetadata.loading && !!state.datasetMetadata.datasetMetadata;
