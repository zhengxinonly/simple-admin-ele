<script setup lang="ts">
import { ElMessage, ElMessageBox } from "element-plus";
import { computed, onMounted, reactive, ref } from "vue";

import EntityDrawer from "@/components/business/EntityDrawer.vue";
import PageHeader from "@/components/business/PageHeader.vue";
import TableSection from "@/components/business/TableSection.vue";
import {
    batchDeleteDepartments,
    createDepartment,
    deleteDepartment,
    getDepartmentList,
    getDepartmentTreeSelect,
    updateDepartment,
} from "@/api/modules/department";
import type { DepartmentRecord } from "@/types/department";
import type { TreeOption } from "@/types/user";

const loading = ref(false);
const saving = ref(false);
const drawerVisible = ref(false);
const tableData = ref<DepartmentRecord[]>([]);
const departmentTree = ref<TreeOption[]>([]);
const selectedRows = ref<DepartmentRecord[]>([]);

const page = reactive({
    page: 1,
    size: 10,
    total: 0,
});

const editForm = reactive<DepartmentRecord>({
    name: "",
    leader: "",
    enable: true,
    sort: 0,
    pid: 0,
});

const formRef = ref();

const drawerTitle = computed(() => (editForm.id ? "修改部门" : "新增部门"));

const formRules = {
    name: [{ required: true, message: "请输入部门名称", trigger: "blur" }],
};

function resetEditForm() {
    editForm.id = undefined;
    editForm.name = "";
    editForm.leader = "";
    editForm.enable = true;
    editForm.sort = 0;
    editForm.pid = 0;
}

function openCreate() {
    resetEditForm();
    drawerVisible.value = true;
}

function openEdit(row: DepartmentRecord) {
    editForm.id = row.id;
    editForm.name = row.name;
    editForm.leader = row.leader || "";
    editForm.enable = !!row.enable;
    editForm.sort = row.sort || 0;
    editForm.pid = row.pid || 0;
    drawerVisible.value = true;
}

async function loadDepartmentTree() {
    const response = await getDepartmentTreeSelect();
    departmentTree.value = response.data;
}

async function loadDepartments() {
    loading.value = true;

    try {
        const response = await getDepartmentList({
            page: page.page,
            size: page.size,
        });
        tableData.value = response.data;
        page.total = response.total;
    } finally {
        loading.value = false;
    }
}

async function handleDelete(row: DepartmentRecord) {
    if (!row.id) {
        return;
    }

    await ElMessageBox.confirm("删除部门后无法恢复，是否继续？", "警告", {
        confirmButtonText: "删除",
        cancelButtonText: "取消",
        type: "warning",
    });

    await deleteDepartment(row.id);
    ElMessage.success("删除成功");
    await Promise.all([loadDepartments(), loadDepartmentTree()]);
}

async function handleBatchDelete() {
    const ids = selectedRows.value
        .map(item => item.id)
        .filter((item): item is number => typeof item === "number");

    if (ids.length === 0) {
        ElMessage.warning("请先选择要删除的部门");
        return;
    }

    await ElMessageBox.confirm(`将删除 ${ids.length} 个部门，是否继续？`, "批量删除", {
        confirmButtonText: "删除",
        cancelButtonText: "取消",
        type: "warning",
    });

    await batchDeleteDepartments(ids);
    selectedRows.value = [];
    ElMessage.success("批量删除成功");
    await Promise.all([loadDepartments(), loadDepartmentTree()]);
}

async function handleSubmit() {
    await formRef.value.validate();
    saving.value = true;

    try {
        if (editForm.id) {
            await updateDepartment(editForm);
            ElMessage.success("修改成功");
        } else {
            await createDepartment(editForm);
            ElMessage.success("创建成功");
        }

        drawerVisible.value = false;
        await Promise.all([loadDepartments(), loadDepartmentTree()]);
    } finally {
        saving.value = false;
    }
}

function handleSelectionChange(rows: DepartmentRecord[]) {
    selectedRows.value = rows;
}

async function handlePageChange(nextPage: number) {
    page.page = nextPage;
    await loadDepartments();
}

async function handleSizeChange(nextSize: number) {
    page.size = nextSize;
    page.page = 1;
    await loadDepartments();
}

onMounted(async () => {
    await Promise.all([loadDepartments(), loadDepartmentTree()]);
});
</script>

<template>
    <div class="departments-page">
        <PageHeader
            title="部门管理"
            description="按后端 departments 语义实现，包含树表、增删改和批量删除。"
        >
            <template #actions>
                <el-button type="danger" plain @click="handleBatchDelete">批量删除</el-button>
                <el-button type="primary" @click="openCreate">新增部门</el-button>
            </template>
        </PageHeader>

        <TableSection
            :current-page="page.page"
            :page-size="page.size"
            :total="page.total"
            @page-change="handlePageChange"
            @size-change="handleSizeChange"
        >
            <el-table
                v-loading="loading"
                :data="tableData"
                border
                row-key="id"
                default-expand-all
                @selection-change="handleSelectionChange"
            >
                <el-table-column type="selection" width="52" />
                <el-table-column prop="name" label="部门名" min-width="180" />
                <el-table-column prop="id" label="部门 ID" width="100" />
                <el-table-column prop="leader" label="负责人" min-width="160" />
                <el-table-column label="状态" width="90">
                    <template #default="{ row }">
                        <el-tag :type="row.enable ? 'success' : 'danger'">
                            {{ row.enable ? "启用" : "禁用" }}
                        </el-tag>
                    </template>
                </el-table-column>
                <el-table-column prop="sort" label="排序" width="80" />
                <el-table-column prop="create_at" label="创建时间" min-width="180" />
                <el-table-column prop="pid" label="上级 ID" width="100" />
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
            size="560px"
            :loading="saving"
            @submit="handleSubmit"
        >
            <el-form ref="formRef" :model="editForm" :rules="formRules" label-width="100px">
                <el-form-item label="ID">
                    <el-input :model-value="editForm.id" disabled />
                </el-form-item>
                <el-form-item label="部门名" prop="name">
                    <el-input v-model="editForm.name" />
                </el-form-item>
                <el-form-item label="负责人">
                    <el-input v-model="editForm.leader" />
                </el-form-item>
                <el-form-item label="排序">
                    <el-input-number
                        v-model="editForm.sort"
                        :min="0"
                        class="departments-page__field"
                    />
                </el-form-item>
                <el-form-item label="上级部门">
                    <el-tree-select
                        v-model="editForm.pid"
                        :data="departmentTree"
                        check-strictly
                        clearable
                        class="departments-page__field"
                    />
                </el-form-item>
                <el-form-item label="状态">
                    <el-switch
                        v-model="editForm.enable"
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
.departments-page {
    display: grid;
    gap: 16px;
}

.departments-page__field {
    width: 100%;
}
</style>
