<script setup lang="ts">
import { ElMessage, ElMessageBox } from "element-plus";
import { computed, onMounted, reactive, ref } from "vue";

import EntityDrawer from "@/components/business/EntityDrawer.vue";
import PageHeader from "@/components/business/PageHeader.vue";
import TableSection from "@/components/business/TableSection.vue";
import { getPermissionTree } from "@/api/modules/permissions";
import {
    createRole,
    deleteRole,
    getRoleList,
    getRolePermissionIds,
    updateRole,
    updateRolePermissions,
} from "@/api/modules/role";
import type { PermissionTreeNode, RoleRecord } from "@/types/role";

const loading = ref(false);
const saving = ref(false);
const authorizing = ref(false);
const drawerVisible = ref(false);
const authorizeVisible = ref(false);
const tableData = ref<RoleRecord[]>([]);
const permissionTree = ref<PermissionTreeNode[]>([]);
const checkedPermissionIds = ref<number[]>([]);
const authorizeRoleId = ref<number | null>(null);
const authorizeRoleName = ref("");

const page = reactive({
    page: 1,
    size: 10,
    total: 0,
});

const editForm = reactive<RoleRecord>({
    name: "",
    code: "",
    desc: "",
});

const formRef = ref();
const permissionTreeRef = ref();

const formRules = {
    name: [
        {
            required: true,
            message: "请输入角色名",
            trigger: "blur",
        },
    ],
    code: [
        {
            required: true,
            message: "请输入角色标识",
            trigger: "blur",
        },
    ],
};

const drawerTitle = computed(() => (editForm.id ? "修改角色" : "新增角色"));

function resetEditForm() {
    editForm.id = undefined;
    editForm.name = "";
    editForm.code = "";
    editForm.desc = "";
}

function openCreate() {
    resetEditForm();
    drawerVisible.value = true;
}

function openEdit(row: RoleRecord) {
    editForm.id = row.id;
    editForm.name = row.name;
    editForm.code = row.code;
    editForm.desc = row.desc || "";
    drawerVisible.value = true;
}

async function loadRoles() {
    loading.value = true;

    try {
        const response = await getRoleList({
            page: page.page,
            size: page.size,
        });
        tableData.value = response.data;
        page.total = response.total;
    } finally {
        loading.value = false;
    }
}

async function ensurePermissionTree() {
    if (permissionTree.value.length > 0) {
        return;
    }

    const response = await getPermissionTree();
    permissionTree.value = response.data;
}

async function handleDelete(row: RoleRecord) {
    if (!row.id) {
        return;
    }

    await ElMessageBox.confirm("删除角色后无法恢复，是否继续？", "警告", {
        confirmButtonText: "删除",
        cancelButtonText: "取消",
        type: "warning",
    });

    await deleteRole(row.id);
    ElMessage.success("删除成功");
    await loadRoles();
}

async function handleSubmit() {
    await formRef.value.validate();
    saving.value = true;

    try {
        if (editForm.id) {
            await updateRole(editForm);
            ElMessage.success("修改成功");
        } else {
            await createRole(editForm);
            ElMessage.success("创建成功");
        }

        drawerVisible.value = false;
        await loadRoles();
    } finally {
        saving.value = false;
    }
}

async function openAuthorize(row: RoleRecord) {
    if (!row.id) {
        return;
    }

    authorizeVisible.value = true;
    authorizeRoleId.value = row.id;
    authorizeRoleName.value = row.name;

    await ensurePermissionTree();
    const response = await getRolePermissionIds(row.id);
    const value = response.data;

    if (Array.isArray(value) && value.every(item => typeof item === "number")) {
        checkedPermissionIds.value = value;
    } else {
        checkedPermissionIds.value = [];
    }
}

async function handleAuthorizeSubmit() {
    if (!authorizeRoleId.value) {
        return;
    }

    authorizing.value = true;

    try {
        const checked = permissionTreeRef.value?.getCheckedKeys(false) || [];
        const halfChecked = permissionTreeRef.value?.getHalfCheckedKeys(false) || [];
        const permissionIds = [...checked, ...halfChecked].filter(
            (item: unknown, index: number, arr: unknown[]) =>
                typeof item === "number" && arr.indexOf(item) === index
        ) as number[];

        await updateRolePermissions(authorizeRoleId.value, permissionIds);
        ElMessage.success("授权成功");
        authorizeVisible.value = false;
    } finally {
        authorizing.value = false;
    }
}

async function handlePageChange(nextPage: number) {
    page.page = nextPage;
    await loadRoles();
}

async function handleSizeChange(nextSize: number) {
    page.size = nextSize;
    page.page = 1;
    await loadRoles();
}

onMounted(async () => {
    await loadRoles();
});
</script>

<template>
    <div class="role-page">
        <PageHeader
            title="角色管理"
            description="当前已迁移角色列表、增删改和授权抽屉，后续可继续衔接权限管理页。"
        >
            <template #actions>
                <el-button type="primary" @click="openCreate">新增角色</el-button>
            </template>
        </PageHeader>

        <TableSection
            :current-page="page.page"
            :page-size="page.size"
            :total="page.total"
            @page-change="handlePageChange"
            @size-change="handleSizeChange"
        >
            <el-table v-loading="loading" :data="tableData" border>
                <el-table-column prop="id" label="角色 ID" width="90" />
                <el-table-column prop="name" label="角色名" min-width="160" />
                <el-table-column prop="code" label="角色标识" min-width="180" />
                <el-table-column prop="desc" label="角色描述" min-width="220" />
                <el-table-column label="操作" width="220" fixed="right">
                    <template #default="{ row }">
                        <el-space>
                            <el-button type="success" link @click="openAuthorize(row)"
                                >授权</el-button
                            >
                            <el-button type="primary" link @click="openEdit(row)">修改</el-button>
                            <el-button type="danger" link @click="handleDelete(row)"
                                >删除</el-button
                            >
                        </el-space>
                    </template>
                </el-table-column>
            </el-table>
        </TableSection>

        <EntityDrawer
            v-model="drawerVisible"
            :title="drawerTitle"
            size="520px"
            :loading="saving"
            @submit="handleSubmit"
        >
            <el-form ref="formRef" :model="editForm" :rules="formRules" label-width="100px">
                <el-form-item label="ID">
                    <el-input :model-value="editForm.id" disabled />
                </el-form-item>
                <el-form-item label="角色名" prop="name">
                    <el-input v-model="editForm.name" />
                </el-form-item>
                <el-form-item label="角色标识" prop="code">
                    <el-input v-model="editForm.code" />
                </el-form-item>
                <el-form-item label="角色描述">
                    <el-input v-model="editForm.desc" type="textarea" :rows="4" />
                </el-form-item>
            </el-form>
        </EntityDrawer>

        <EntityDrawer
            v-model="authorizeVisible"
            title="角色授权"
            size="560px"
            :loading="authorizing"
            confirm-text="提交授权"
            @submit="handleAuthorizeSubmit"
        >
            <el-form label-width="90px">
                <el-form-item label="当前角色">
                    <el-input :model-value="authorizeRoleName" disabled />
                </el-form-item>
                <el-form-item label="权限树">
                    <el-tree
                        ref="permissionTreeRef"
                        :data="permissionTree"
                        :default-checked-keys="checkedPermissionIds"
                        :props="{ label: 'name', children: 'children' }"
                        node-key="id"
                        show-checkbox
                        check-strictly
                        default-expand-all
                        class="role-page__tree"
                    />
                </el-form-item>
            </el-form>
        </EntityDrawer>
    </div>
</template>

<style scoped lang="scss">
.role-page {
    display: grid;
    gap: 16px;
}

.role-page__tree {
    width: 100%;
}
</style>
