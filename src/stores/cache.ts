import { defineStore } from "pinia";
import { ref } from "vue";

import type { TreeOption } from "@/types/user";
import { getRoleTree } from "@/api/modules/role";

export const useCacheStore = defineStore(
  "next-cache",
  () => {
    const roleTree = ref<TreeOption[]>([]);

    async function ensureRoleTree() {
      if (roleTree.value.length > 0) {
        return roleTree.value;
      }

      const response = await getRoleTree();
      roleTree.value = response.data;
      return roleTree.value;
    }

    return {
      roleTree,
      ensureRoleTree,
    }
  },
  {
    persist: {
      storage: sessionStorage,
      pick: ["roleTree"],
    }
  }
);
