export interface UserRecord {
    id?: number;
    username: string;
    mobile: string;
    create_at?: string;
    is_disable?: boolean;
    role_ids?: number[];
    department_ids?: number[];
    password_hash?: string;
}

export interface TreeOption {
    value?: number | string;
    label: string;
    children?: TreeOption[];
}
