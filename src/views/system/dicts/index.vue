<script setup lang="ts">
import { ElMessage, ElMessageBox } from "element-plus";
import { computed, onMounted, reactive, ref } from "vue";

import EntityDrawer from "@/components/business/EntityDrawer.vue";
import PageHeader from "@/components/business/PageHeader.vue";
import TableSection from "@/components/business/TableSection.vue";
import {
    batchDeleteDicts,
    createDict,
    deleteDict,
    getDictList,
    updateDict,
} from "@/api/modules/dict";
import type { DictRecord } from "@/types/dict";

const loading = ref(false);
const saving = ref(false);
const drawerVisible = ref(false);
const tableData = ref<DictRecord[]>([]);
const selectedRows = ref<DictRecord[]>([]);

const page = reactive({
    page: 1,
    size: 10,
    total: 0,
});

const searchForm = reactive({
    key: "",
});

const editForm = reactive<DictRecord>({
    dict_code: "",
    dict_sort: 0,
    dict_label: "",
    dict_value: "",
    dict_type: "",
    describe: "",
    is_default: false,
});

const formRef = ref();

const drawerTitle = computed(() => (editForm.id ? "修改字典" : "新增字典"));

const formRules = {
    dict_code: [{ required: true, message: "请输入字典编码", trigger: "blur" }],
    dict_label: [{ required: true, message: "请输入字典标签", trigger: "blur" }],
    dict_value: [{ required: true, message: "请输入字典键值", trigger: "blur" }],
};

function resetEditForm() {
    editForm.id = undefined;
    editForm.dict_code = "";
    editForm.dict_sort = 0;
    editForm.dict_label = "";
    editForm.dict_value = "";
    editForm.dict_type = "";
    editForm.describe = "";
    editForm.is_default = false;
}

function openCreate() {
    resetEditForm();
    drawerVisible.value = true;
}

function openEdit(row: DictRecord) {
    editForm.id = row.id;
    editForm.dict_code = row.dict_code;
    editForm.dict_sort = row.dict_sort || 0;
    editForm.dict_label = row.dict_label;
    editForm.dict_value = row.dict_value;
    editForm.dict_type = row.dict_type || "";
    editForm.describe = row.describe || "";
    editForm.is_default = !!row.is_default;
    drawerVisible.value = true;
}

async function loadDicts() {
    loading.value = true;

    try {
        const response = await getDictList({
            page: page.page,
            size: page.size,
            key: searchForm.key || undefined,
        });
        tableData.value = response.data;
        page.total = response.total;
    } finally {
        loading.value = false;
    }
}

async function handleSearch() {
    page.page = 1;
    await loadDicts();
}

async function handleReset() {
    searchForm.key = "";
    page.page = 1;
    await loadDicts();
}

async function handleDelete(row: DictRecord) {
    if (!row.id) {
        return;
    }

    await ElMessageBox.confirm("删除字典后无法恢复，是否继续？", "警告", {
        confirmButtonText: "删除",
        cancelButtonText: "取消",
        type: "warning",
    });

    await deleteDict(row.id);
    ElMessage.success("删除成功");
    await loadDicts();
}

async function handleBatchDelete() {
    const ids = selectedRows.value
        .map(item => item.id)
        .filter((item): item is number => typeof item === "number");

    if (ids.length === 0) {
        ElMessage.warning("请先选择要删除的字典");
        return;
    }

    await ElMessageBox.confirm(`将删除 ${ids.length} 条字典，是否继续？`, "批量删除", {
        confirmButtonText: "删除",
        cancelButtonText: "取消",
        type: "warning",
    });

    await batchDeleteDicts(ids);
    selectedRows.value = [];
    ElMessage.success("批量删除成功");
    await loadDicts();
}

async function handleSubmit() {
    await formRef.value.validate();
    saving.value = true;

    try {
        if (editForm.id) {
            await updateDict(editForm);
            ElMessage.success("修改成功");
        } else {
            await createDict(editForm);
            ElMessage.success("创建成功");
        }

        drawerVisible.value = false;
        await loadDicts();
    } finally {
        saving.value = false;
    }
}

function handleSelectionChange(rows: DictRecord[]) {
    selectedRows.value = rows;
}

async function handlePageChange(nextPage: number) {
    page.page = nextPage;
    await loadDicts();
}

async function handleSizeChange(nextSize: number) {
    page.size = nextSize;
    page.page = 1;
    await loadDicts();
}

onMounted(async () => {
    await loadDicts();
});
</script>

<template>
    <div class="dicts-page">
        <PageHeader
            title="字典管理"
            description="按后端 dicts 语义实现，包含搜索、分页、增删改和批量删除。"
        >
            <template #actions>
                <el-button type="danger" plain @click="handleBatchDelete">批量删除</el-button>
                <el-button type="primary" @click="openCreate">新增字典</el-button>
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
                <el-form :inline="true" :model="searchForm">
                    <el-form-item>
                        <el-input
                            v-model="searchForm.key"
                            placeholder="请输入字典编码或关键字"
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
                @selection-change="handleSelectionChange"
            >
                <el-table-column type="selection" width="52" />
                <el-table-column type="index" label="序号" width="70">
                    <template #default="{ $index }">
                        {{ (page.page - 1) * page.size + $index + 1 }}
                    </template>
                </el-table-column>
                <el-table-column prop="id" label="ID" width="90" />
                <el-table-column prop="dict_code" label="字典编码" min-width="150" />
                <el-table-column prop="dict_sort" label="排序" width="80" />
                <el-table-column prop="dict_label" label="字典标签" min-width="140" />
                <el-table-column prop="dict_value" label="字典键值" min-width="140" />
                <el-table-column prop="dict_type" label="字典类型" min-width="120" />
                <el-table-column label="默认显示" width="100">
                    <template #default="{ row }">
                        <el-tag :type="row.is_default ? 'success' : 'info'">
                            {{ row.is_default ? "是" : "否" }}
                        </el-tag>
                    </template>
                </el-table-column>
                <el-table-column
                    prop="describe"
                    label="字典描述"
                    min-width="180"
                    show-overflow-tooltip
                />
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
                <el-form-item label="字典编码" prop="dict_code">
                    <el-input v-model="editForm.dict_code" />
                </el-form-item>
                <el-form-item label="字典排序">
                    <el-input-number
                        v-model="editForm.dict_sort"
                        :min="0"
                        class="dicts-page__field"
                    />
                </el-form-item>
                <el-form-item label="字典标签" prop="dict_label">
                    <el-input v-model="editForm.dict_label" />
                </el-form-item>
                <el-form-item label="字典键值" prop="dict_value">
                    <el-input v-model="editForm.dict_value" />
                </el-form-item>
                <el-form-item label="字典类型">
                    <el-input v-model="editForm.dict_type" />
                </el-form-item>
                <el-form-item label="默认显示">
                    <el-switch v-model="editForm.is_default" />
                </el-form-item>
                <el-form-item label="字典描述">
                    <el-input v-model="editForm.describe" type="textarea" :rows="4" />
                </el-form-item>
            </el-form>
        </EntityDrawer>
    </div>
</template>

<style scoped lang="scss">
.dicts-page {
    display: grid;
    gap: 16px;
}

.dicts-page__field {
    width: 100%;
}
</style>
