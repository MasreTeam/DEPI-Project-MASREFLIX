import { useSyncExternalStore } from 'react';
import { dataSourceStore } from '../services/dataSourceStore';

/** { demo: boolean, reason: string | null } */
export default function useDataSource() {
  return useSyncExternalStore(dataSourceStore.subscribe, dataSourceStore.get, dataSourceStore.get);
}
