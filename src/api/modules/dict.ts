import { http } from "@/api/http";
import type { ApiListResponse, ApiObjectResponse } from "@/types/api";
import type { DictRecord } from "@/types/dict";

export interface DictOption {
    label: string;
    value: string;
}

export function getDictList(params: Record<string, unknown>) {
    return http.get<never, ApiListResponse<DictRecord>>("/dicts", { params });
}

export function searchDictOptions(dictCode?: string) {
    return http.get<never, ApiObjectResponse<DictOption[]>>("/dicts/search", {
        params: {
            dict_code: dictCode,
        },
    });
}

export function createDict(data: DictRecord) {
    return http.post("/dicts", data);
}

export function updateDict(data: DictRecord) {
    return http.put("/dicts", data);
}

export function deleteDict(id: number) {
    return http.delete(`/dicts/${id}`);
}

export function batchDeleteDicts(ids: number[]) {
    return http.delete("/dicts/batch-delete", {
        data: { ids },
    });
}
