import { http } from "@/api/http";
import type { ApiListResponse, ApiObjectResponse } from "@/types/api";
import type { UserRecord } from "@/types/user";

export function getProfile() {
    return http.get("/auth/me");
}

export function getUserList(params: Record<string, unknown>) {
    return http.get<never, ApiListResponse<UserRecord>>("/users", { params });
}

export function createUser(data: UserRecord) {
    return http.post<never, ApiObjectResponse<UserRecord>>("/users", data);
}

export function updateUser(data: UserRecord) {
    return http.put<never, ApiObjectResponse<UserRecord>>("/users", data);
}

export function deleteUser(id: number) {
    return http.delete(`/users/${id}`);
}
