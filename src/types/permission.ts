export interface PermissionRecord {
    id?: number;
    name: string;
    code?: string;
    type?: string;
    url?: string;
    icon_sign?: string;
    status?: boolean | number;
    sort?: number;
    open_type?: string;
    pid?: number;
    children?: PermissionRecord[];
    isParent?: boolean;
}
