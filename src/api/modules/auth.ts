import { http } from "@/api/http";

export function login(data: Record<string, unknown>) {
    return http.post("/auth/login", data);
}

export function changePassword(data: Record<string, unknown>) {
    return http.post("/auth/change-password", data);
}
