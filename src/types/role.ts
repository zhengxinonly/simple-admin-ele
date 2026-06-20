export interface RoleRecord {
    id?: number;
    name: string;
    code: string;
    desc?: string;
}

export interface PermissionTreeNode {
    id: number;
    label: string;
    children?: PermissionTreeNode[];
}
