<script setup lang="ts">
import { ElMessage, ElMessageBox } from "element-plus";
import { computed, onMounted, reactive, ref } from "vue";

import EntityDrawer from "@/components/business/EntityDrawer.vue";
import PageHeader from "@/components/business/PageHeader.vue";
import TableSection from "@/components/business/TableSection.vue";
import {
    batchDeletePermissions,
    createPermission,
    deletePermission,
    getPermissionTree,
    getPermissionTreeTable,
    updatePermission,
} from "@/api/modules/permissions";
import type { PermissionRecord } from "@/types/permission";
import type { PermissionTreeNode } from "@/types/role";

const loading = ref(false);
const saving = ref(false);
const drawerVisible = ref(false);
const tableData = ref<PermissionRecord[]>([]);
const permissionTree = ref<PermissionTreeNode[]>([]);
const selectedRows = ref<PermissionRecord[]>([]);

const page = reactive({
    page: 1,
    size: 10,
    total: 0,
});

const searchForm = reactive({
    name: "",
    code: "",
});

const editForm = reactive<PermissionRecord>({
    name: "",
    code: "",
    type: "menu",
    url: "",
    icon_sign: "",
    sort: 0,
    open_type: "",
    pid: 0,
    status: 1,
});

const formRef = ref();

const drawerTitle = computed(() => (editForm.id ? "修改权限" : "新增权限"));

const formRules = {
    name: [{ required: true, message: "请输入权限名称", trigger: "blur" }],
    code: [{ required: true, message: "请输入权限编码", trigger: "blur" }],
    type: [{ required: true, message: "请选择权限类型", trigger: "change" }],
};

const permissionTypeOptions = [
    { label: "菜单", value: "menu" },
    { label: "路径", value: "path" },
    { label: "按钮", value: "auth" },
];

function resetEditForm() {
    editForm.id = undefined;
    editForm.name = "";
    editForm.code = "";
    editForm.type = "menu";
    editForm.url = "";
    editForm.icon_sign = "";
    editForm.sort = 0;
    editForm.open_type = "";
    editForm.pid = 0;
    editForm.status = 1;
}

function openCreate() {
    resetEditForm();
    drawerVisible.value = true;
}

function openEdit(row: PermissionRecord) {
    editForm.id = row.id;
    editForm.name = row.name;
    editForm.code = row.code || "";
    editForm.type = row.type || "menu";
    editForm.url = row.url || "";
    editForm.icon_sign = row.icon_sign || "";
    editForm.sort = row.sort || 0;
    editForm.open_type = row.open_type || "";
    editForm.pid = row.pid || 0;
    editForm.status = typeof row.status === "boolean" ? (row.status ? 1 : 0) : (row.status ?? 1);
    drawerVisible.value = true;
}

async function loadPermissionTree() {
    const response = await getPermissionTree();
    permissionTree.value = response.data;
}

async function loadPermissions() {
    loading.value = true;

    try {
        const response = await getPermissionTreeTable({
            page: page.page,
            size: page.size,
            name: searchForm.name || undefined,
            code: searchForm.code || undefined,
        });
        tableData.value = response.data;
        page.total = response.total;
    } finally {
        loading.value = false;
    }
}

async function handleSearch() {
    page.page = 1;
    await loadPermissions();
}

async function handleReset() {
    searchForm.name = "";
    searchForm.code = "";
    page.page = 1;
    await loadPermissions();
}

async function handleDelete(row: PermissionRecord) {
    if (!row.id) {
        return;
    }

    await ElMessageBox.confirm("删除权限后无法恢复，是否继续？", "警告", {
        confirmButtonText: "删除",
        cancelButtonText: "取消",
        type: "warning",
    });

    await deletePermission(row.id);
    ElMessage.success("删除成功");
    await Promise.all([loadPermissions(), loadPermissionTree()]);
}

async function handleBatchDelete() {
    const ids = selectedRows.value
        .map(item => item.id)
        .filter((item): item is number => typeof item === "number");

    if (ids.length === 0) {
        ElMessage.warning("请先选择要删除的权限");
        return;
    }

    await ElMessageBox.confirm(`将删除 ${ids.length} 条权限，是否继续？`, "批量删除", {
        confirmButtonText: "删除",
        cancelButtonText: "取消",
        type: "warning",
    });

    await batchDeletePermissions(ids);
    ElMessage.success("批量删除成功");
    selectedRows.value = [];
    await Promise.all([loadPermissions(), loadPermissionTree()]);
}

async function handleSubmit() {
    await formRef.value.validate();
    saving.value = true;

    try {
        if (editForm.id) {
            await updatePermission(editForm);
            ElMessage.success("修改成功");
        } else {
            await createPermission(editForm);
            ElMessage.success("创建成功");
        }

        drawerVisible.value = false;
        await Promise.all([loadPermissions(), loadPermissionTree()]);
    } finally {
        saving.value = false;
    }
}

function handleSelectionChange(rows: PermissionRecord[]) {
    selectedRows.value = rows;
}

async function handlePageChange(nextPage: number) {
    page.page = nextPage;
    await loadPermissions();
}

async function handleSizeChange(nextSize: number) {
    page.size = nextSize;
    page.page = 1;
    await loadPermissions();
}

onMounted(async () => {
    await Promise.all([loadPermissions(), loadPermissionTree()]);
});
</script>

<template>
    <div class="permissions-page">
        <PageHeader
            title="权限管理"
            description="按后端 permissions 语义实现，包含搜索、树表、增删改和批量删除。"
        >
            <template #actions>
                <el-button type="danger" plain @click="handleBatchDelete">批量删除</el-button>
                <el-button type="primary" @click="openCreate">新增权限</el-button>
            </template>
        </PageHeader>

        <TableSection
            :current-page="page.page"
            :page-size="page.size"
            :total="page.total"
            @page-change="handlePageChange"
            @size-change="handleSizeChange"
        >
            <template #search>
                <el-form :inline="true" :model="searchForm" class="permissions-page__search">
                    <el-form-item>
                        <el-input v-model="searchForm.name" placeholder="请输入权限名" clearable />
                    </el-form-item>
                    <el-form-item>
                        <el-input
                            v-model="searchForm.code"
                            placeholder="请输入权限编码"
                            clearable
                        />
                    </el-form-item>
                    <el-form-item>
                        <el-button type="primary" @click="handleSearch">查询</el-button>
                        <el-button @click="handleReset">重置</el-button>
                    </el-form-item>
                </el-form>
            </template>

            <el-table
                v-loading="loading"
                :data="tableData"
                border
                row-key="id"
                default-expand-all
                @selection-change="handleSelectionChange"
            >
                <el-table-column type="selection" width="52" />
                <el-table-column prop="name" label="权限名" min-width="180" />
                <el-table-column prop="id" label="权限 ID" width="100" />
                <el-table-column
                    prop="code"
                    label="权限编码"
                    min-width="180"
                    show-overflow-tooltip
                />
                <el-table-column prop="sort" label="排序" width="80" />
                <el-table-column prop="type" label="权限类型" width="100" />
                <el-table-column
                    prop="url"
                    label="路径地址"
                    min-width="220"
                    show-overflow-tooltip
                />
                <el-table-column prop="pid" label="父级 ID" width="100" />
                <el-table-column prop="open_type" label="打开方式" width="120" />
                <el-table-column
                    prop="icon_sign"
                    label="图标"
                    min-width="180"
                    show-overflow-tooltip
                />
                <el-table-column label="状态" width="90">
                    <template #default="{ row }">
                        <el-tag :type="row.status ? 'success' : 'danger'">
                            {{ row.status ? "启用" : "禁用" }}
                        </el-tag>
                    </template>
                </el-table-column>
                <el-table-column label="操作" width="140" fixed="right">
                    <template #default="{ row }">
                        <el-space>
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
            size="620px"
            :loading="saving"
            @submit="handleSubmit"
        >
            <el-form ref="formRef" :model="editForm" :rules="formRules" label-width="100px">
                <el-form-item label="ID">
                    <el-input :model-value="editForm.id" disabled />
                </el-form-item>
                <el-form-item label="权限名" prop="name">
                    <el-input v-model="editForm.name" />
                </el-form-item>
                <el-form-item label="权限编码" prop="code">
                    <el-input v-model="editForm.code" />
                </el-form-item>
                <el-form-item label="权限类型" prop="type">
                    <el-select v-model="editForm.type" class="permissions-page__field">
                        <el-option
                            v-for="item in permissionTypeOptions"
                            :key="item.value"
                            :label="item.label"
                            :value="item.value"
                        />
                    </el-select>
                </el-form-item>
                <el-form-item label="路径地址">
                    <el-input v-model="editForm.url" />
                </el-form-item>
                <el-form-item label="图标标识">
                    <el-input v-model="editForm.icon_sign" />
                </el-form-item>
                <el-form-item label="排序">
                    <el-input-number
                        v-model="editForm.sort"
                        :min="0"
                        class="permissions-page__field"
                    />
                </el-form-item>
                <el-form-item label="打开方式">
                    <el-input v-model="editForm.open_type" />
                </el-form-item>
                <el-form-item label="父级权限">
                    <el-tree-select
                        v-model="editForm.pid"
                        :data="permissionTree"
                        check-strictly
                        class="permissions-page__field"
                        clearable
                    />
                </el-form-item>
                <el-form-item label="状态">
                    <el-switch
                        v-model="editForm.status"
                        :active-value="1"
                        :inactive-value="0"
                        inline-prompt
                        active-text="启用"
                        inactive-text="禁用"
                    />
                </el-form-item>
            </el-form>
        </EntityDrawer>
    </div>
</template>

<style scoped lang="scss">
.permissions-page {
    display: grid;
    gap: 16px;
}

.permissions-page__search {
    display: flex;
    flex-wrap: wrap;
    gap: 12px 0;
}

.permissions-page__field {
    width: 100%;
}
</style>
