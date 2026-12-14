import { readJSON, writeJSON } from "../../../core/storage/json";
import type { StringStorage } from "../../../core/storage/json";
import type { Mission } from "../domain/types";
export interface EnterpriseData {
  runs: Mission[];
  [key: string]: unknown;
}
export const ENTERPRISE_KEY = "adnwin_ent";
function valid(value: unknown): value is EnterpriseData {
  return Boolean(
    value &&
    typeof value === "object" &&
    !Array.isArray(value) &&
    ((value as EnterpriseData).runs === undefined ||
      Array.isArray((value as EnterpriseData).runs)),
  );
}
export function enterpriseRepository(storage: StringStorage) {
  return {
    read: () => {
      const result = readJSON(storage, ENTERPRISE_KEY, valid, () => ({
        runs: [],
      }));
      return result.ok
        ? {
            ...result,
            value: { ...result.value, runs: result.value.runs || [] },
          }
        : result;
    },
    write: (value: EnterpriseData) => writeJSON(storage, ENTERPRISE_KEY, value),
  };
}
