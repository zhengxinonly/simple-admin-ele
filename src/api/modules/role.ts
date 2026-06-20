import { http } from "@/api/http";
import type { ApiListResponse, ApiObjectResponse } from "@/types/api";
import type { PermissionTreeNode, RoleRecord } from "@/types/role";
import type { TreeOption } from "@/types/user";

export function getRoleTree() {
    return http.get<never, ApiObjectResponse<TreeOption[]>>("/roles/tree-select");
}

export function getRoleList(params: Record<string, unknown>) {
    return http.get<never, ApiListResponse<RoleRecord>>("/roles", { params });
}

export function createRole(data: RoleRecord) {
    return http.post<never, ApiObjectResponse<RoleRecord>>("/roles", data);
}

export function updateRole(data: RoleRecord) {
    return http.put<never, ApiObjectResponse<RoleRecord>>("/roles", data);
}

export function deleteRole(id: number) {
    return http.delete(`/roles/${id}`);
}

export function getRolePermissionIds(roleId: number) {
    return http.get<never, ApiObjectResponse<number[] | PermissionTreeNode[]>>(
        `/roles/${roleId}/permissions`
    );
}

export function updateRolePermissions(roleId: number, permissionIds: number[]) {
    return http.put(`/roles/${roleId}/permissions`, { permission_ids: permissionIds });
}
