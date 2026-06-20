import { http } from "@/api/http";
import type { ApiListResponse, ApiObjectResponse } from "@/types/api";
import type { DepartmentRecord } from "@/types/department";
import type { TreeOption } from "@/types/user";

export function getDepartmentTreeSelect() {
    return http.get<never, ApiObjectResponse<TreeOption[]>>("/departments/tree-select");
}

export function getDepartmentList(params: Record<string, unknown>) {
    return http.get<never, ApiListResponse<DepartmentRecord>>("/departments", { params });
}

export function createDepartment(data: DepartmentRecord) {
    return http.post("/departments", data);
}

export function updateDepartment(data: DepartmentRecord) {
    return http.put("/departments", data);
}

export function deleteDepartment(departmentId: number) {
    return http.delete(`/departments/${departmentId}`);
}

export function batchDeleteDepartments(ids: number[]) {
    return http.delete("/departments/batch-delete", {
        data: { ids },
    });
}
