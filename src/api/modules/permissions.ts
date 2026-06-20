import { http } from "@/api/http";
import type { ApiListResponse, ApiObjectResponse } from "@/types/api";
import type { PermissionTreeNode } from "@/types/role";
import type { PermissionRecord } from "@/types/permission";

export function getPermissionTree() {
    return http.get<never, ApiObjectResponse<PermissionTreeNode[]>>("/permissions/tree");
}

export function getPermissionTreeTable(params: Record<string, unknown>) {
    return http.get<never, ApiListResponse<PermissionRecord>>("/permissions", { params });
}

export function createPermission(data: PermissionRecord) {
    return http.post("/permissions", data);
}

export function updatePermission(data: PermissionRecord) {
    return http.put("/permissions", data);
}

export function deletePermission(permissionId: number) {
    return http.delete(`/permissions/${permissionId}`);
}

export function batchDeletePermissions(ids: number[]) {
    return http.post("/permissions/batch-delete", { ids });
}
