export interface ApiListResponse<T> {
    data: T[];
    total: number;
    msg?: string;
}

export interface ApiObjectResponse<T> {
    data: T;
    msg?: string;
}
