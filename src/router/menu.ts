import type { RouteRecordRaw } from "vue-router";

export interface AppMenuItem {
    title: string;
    path: string;
    order: number;
    icon?: string;
}

export interface AppMenuGroup {
    key: string;
    title: string;
    order: number;
    icon?: string;
    children: AppMenuItem[];
}

interface RouteMetaLike {
    title?: string;
    icon?: string;
    menuGroup?: string;
    menuGroupTitle?: string;
    menuGroupIcon?: string;
    menuGroupOrder?: number;
    order?: number;
    hidden?: boolean;
    permission?: string;
}

export function buildMenuGroups(
    routes: RouteRecordRaw[],
    permissionCodes: string[] = []
): AppMenuGroup[] {
    const groups = new Map<string, AppMenuGroup>();

    routes.forEach(route => {
        const meta = (route.meta || {}) as RouteMetaLike;
        if (meta.hidden || !meta.title || !hasRouteAccess(meta.permission, permissionCodes)) {
            return;
        }

        const groupKey = meta.menuGroup || "default";
        const groupTitle = meta.menuGroupTitle || "菜单";
        const groupIcon = meta.menuGroupIcon;
        const groupOrder = meta.menuGroupOrder || 999;
        const path = normalizePath(route.path);

        if (!groups.has(groupKey)) {
            groups.set(groupKey, {
                key: groupKey,
                title: groupTitle,
                order: groupOrder,
                icon: groupIcon,
                children: [],
            });
        }

        groups.get(groupKey)!.children.push({
            title: meta.title,
            path,
            order: meta.order || 999,
            icon: meta.icon,
        });
    });

    return [...groups.values()]
        .map(group => ({
            ...group,
            children: group.children.sort((a, b) => a.order - b.order),
        }))
        .sort((a, b) => a.order - b.order);
}

function normalizePath(path: string) {
    if (path === "") {
        return "/";
    }
    return path.startsWith("/") ? path : `/${path}`;
}

function hasRouteAccess(permission: string | undefined, permissionCodes: string[]) {
    if (!permission) {
        return true;
    }
    return permissionCodes.includes(permission);
}
