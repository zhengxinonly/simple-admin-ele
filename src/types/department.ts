export interface DepartmentRecord {
    id?: number;
    name: string;
    leader?: string;
    enable?: boolean;
    sort?: number;
    create_at?: string;
    update_at?: string;
    pid?: number;
    children?: DepartmentRecord[];
    isParent?: boolean;
}
