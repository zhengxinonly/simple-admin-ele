import { defineStore } from "pinia";
import { RoleApi } from "@/apis/admin/index.js";

function isEmpty(value) {
    // null 或 undefined
    if (value == null) {
        return true;
    }

    // 字符串、数组、类数组对象
    if (typeof value === "string" || Array.isArray(value)) {
        return value.length === 0;
    }

    // Map 或 Set
    if (value instanceof Map || value instanceof Set) {
        return value.size === 0;
    }

    // 普通对象
    if (typeof value === "object") {
        return Object.keys(value).length === 0;
    }

    // 其他情况 (数字、布尔值等) 不为空
    return false;
}

export const useSysStore = defineStore("sys-store", {
    state: () => {
        return {
            role_data: [], // 字典 id 与 name 的键值对
        };
    },
    getters: {},
    actions: {
        async get_role_data() {
            if (isEmpty(this.role_data)) {
                const response = await RoleApi.get_role_tree();
                this.role_data = response.data;
            } else {
                return this.role_data;
            }
        },
    },
    persist: {
        storage: sessionStorage,
    },
});
