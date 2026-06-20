<script setup lang="ts">
import { ElMessage, ElMessageBox } from "element-plus";
import { computed, onMounted, reactive, ref } from "vue";

import { getDepartmentTreeSelect } from "@/api/modules/department";
import { createUser, deleteUser, getUserList, updateUser } from "@/api/modules/user";
import EntityDrawer from "@/components/business/EntityDrawer.vue";
import PageHeader from "@/components/business/PageHeader.vue";
import TableSection from "@/components/business/TableSection.vue";
import { useCacheStore } from "@/stores/cache";
import type { TreeOption, UserRecord } from "@/types/user";

const cacheStore = useCacheStore();

const loading = ref(false);
const saving = ref(false);
const drawerVisible = ref(false);
const tableData = ref<UserRecord[]>([]);
const roleTree = ref<TreeOption[]>([]);
const departmentTree = ref<TreeOption[]>([]);

const page = reactive({
    page: 1,
    size: 10,
    total: 0,
});

const searchForm = reactive({
    username: "",
    mobile: "",
});

const editForm = reactive<UserRecord>({
    username: "",
    mobile: "",
    is_disable: false,
    role_ids: [],
    department_ids: [],
    password_hash: "",
});

const formRules = {
    username: [
        {
            required: true,
            message: "请输入用户名",
            trigger: "blur",
        },
    ],
    mobile: [
        {
            required: true,
            message: "请输入手机号",
            trigger: "blur",
        },
        {
            validator: (_rule: unknown, value: string, callback: (error?: Error) => void) => {
                const regex = /^1[3-9]\d{9}$/;
                if (!regex.test(value)) {
                    callback(new Error("请输入正确的手机号"));
                    return;
                }
                callback();
            },
            trigger: "blur",
        },
    ],
    password_hash: [
        {
            required: computed(() => !editForm.id).value,
            message: "新增用户时必须填写密码",
            trigger: "blur",
        },
    ],
};

const formRef = ref();

const drawerTitle = computed(() => (editForm.id ? "修改用户" : "新增用户"));

const roleMap = computed<Record<string, string>>(() => {
    const map: Record<string, string> = {};

    const walk = (nodes: TreeOption[]) => {
        nodes.forEach(node => {
            if (node.value !== undefined) {
                map[String(node.value)] = node.label;
            }
            if (node.children?.length) {
                walk(node.children);
            }
        });
    };

    walk(roleTree.value);

    return map;
});

function resetEditForm() {
    editForm.id = undefined;
    editForm.username = "";
    editForm.mobile = "";
    editForm.create_at = "";
    editForm.is_disable = false;
    editForm.role_ids = [];
    editForm.department_ids = [];
    editForm.password_hash = "";
}

function openCreate() {
    resetEditForm();
    drawerVisible.value = true;
}

function openEdit(row: UserRecord) {
    editForm.id = row.id;
    editForm.username = row.username;
    editForm.mobile = row.mobile;
    editForm.create_at = row.create_at || "";
    editForm.is_disable = !!row.is_disable;
    editForm.role_ids = [...(row.role_ids || [])];
    editForm.department_ids = [...(row.department_ids || [])];
    editForm.password_hash = "";
    drawerVisible.value = true;
}

async function loadUsers() {
    loading.value = true;

    try {
        const response = await getUserList({
            page: page.page,
            size: page.size,
            ...searchForm,
        });
        tableData.value = response.data;
        page.total = response.total;
    } finally {
        loading.value = false;
    }
}

async function loadOptions() {
    const [roleResponse, departmentResponse] = await Promise.all([
        cacheStore.ensureRoleTree(),
        getDepartmentTreeSelect(),
    ]);

    roleTree.value = roleResponse;
    departmentTree.value = departmentResponse.data;
}

async function handleSearch() {
    page.page = 1;
    await loadUsers();
}

async function handleReset() {
    searchForm.username = "";
    searchForm.mobile = "";
    page.page = 1;
    await loadUsers();
}

async function handleDelete(row: UserRecord) {
    if (!row.id) {
        return;
    }

    await ElMessageBox.confirm("删除后无法恢复，是否继续？", "警告", {
        confirmButtonText: "删除",
        cancelButtonText: "取消",
        type: "warning",
    });

    await deleteUser(row.id);
    ElMessage.success("删除成功");
    await loadUsers();
}

async function handleSubmit() {
    await formRef.value.validate();
    saving.value = true;

    try {
        if (editForm.id) {
            await updateUser(editForm);
            ElMessage.success("修改成功");
        } else {
            await createUser(editForm);
            ElMessage.success("创建成功");
        }

        drawerVisible.value = false;
        await loadUsers();
    } finally {
        saving.value = false;
    }
}

async function handlePageChange(nextPage: number) {
    page.page = nextPage;
    await loadUsers();
}

async function handleSizeChange(nextSize: number) {
    page.size = nextSize;
    page.page = 1;
    await loadUsers();
}

onMounted(async () => {
    await Promise.all([loadOptions(), loadUsers()]);
});
</script>

<template>
    <div class="user-page">
        <PageHeader
            title="用户管理"
            description="新架构下的第一个完整迁移页面，已接通列表、搜索、创建、修改和删除。"
        >
            <template #actions>
                <el-button type="primary" @click="openCreate">新增用户</el-button>
            </template>
        </PageHeader>

        <TableSection
            :loading="loading"
            :current-page="page.page"
            :page-size="page.size"
            :total="page.total"
            @page-change="handlePageChange"
            @size-change="handleSizeChange"
        >
            <template #search>
                <el-form :inline="true" :model="searchForm" class="user-page__search">
                    <el-form-item>
                        <el-input
                            v-model="searchForm.username"
                            placeholder="请输入用户名"
                            clearable
                        />
                    </el-form-item>
                    <el-form-item>
                        <el-input
                            v-model="searchForm.mobile"
                            placeholder="请输入手机号"
                            clearable
                        />
                    </el-form-item>
                    <el-form-item>
                        <el-button type="primary" @click="handleSearch">查询</el-button>
                        <el-button @click="handleReset">重置</el-button>
                    </el-form-item>
                </el-form>
            </template>

            <el-table v-loading="loading" :data="tableData" border>
                <el-table-column type="index" label="序号" width="70">
                    <template #default="{ $index }">
                        {{ (page.page - 1) * page.size + $index + 1 }}
                    </template>
                </el-table-column>
                <el-table-column prop="username" label="用户名" min-width="160" />
                <el-table-column prop="mobile" label="手机号" min-width="160" />
                <el-table-column prop="create_at" label="创建时间" min-width="180" />
                <el-table-column label="账户状态" width="120">
                    <template #default="{ row }">
                        <el-tag :type="row.is_disable ? 'danger' : 'success'">
                            {{ row.is_disable ? "禁用" : "启用" }}
                        </el-tag>
                    </template>
                </el-table-column>
                <el-table-column label="角色信息" min-width="220">
                    <template #default="{ row }">
                        <div class="user-page__tags">
                            <el-tag
                                v-for="roleId in row.role_ids || []"
                                :key="roleId"
                                type="primary"
                                effect="plain"
                            >
                                {{ roleMap[String(roleId)] || `角色 ${roleId}` }}
                            </el-tag>
                        </div>
                    </template>
                </el-table-column>
                <el-table-column label="操作" width="170" fixed="right">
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
            :loading="saving"
            @submit="handleSubmit"
        >
            <el-form ref="formRef" :model="editForm" :rules="formRules" label-width="100px">
                <el-form-item label="ID">
                    <el-input :model-value="editForm.id" disabled />
                </el-form-item>
                <el-form-item label="用户名" prop="username">
                    <el-input v-model="editForm.username" />
                </el-form-item>
                <el-form-item label="手机号" prop="mobile">
                    <el-input v-model="editForm.mobile" />
                </el-form-item>
                <el-form-item label="账户状态">
                    <el-switch
                        v-model="editForm.is_disable"
                        inline-prompt
                        active-text="禁用"
                        inactive-text="启用"
                    />
                </el-form-item>
                <el-form-item label="创建时间">
                    <el-date-picker
                        v-model="editForm.create_at"
                        type="datetime"
                        value-format="YYYY-MM-DD HH:mm:ss"
                        placeholder="请选择创建时间"
                        class="user-page__field"
                    />
                </el-form-item>
                <el-form-item label="用户角色">
                    <el-tree-select
                        v-model="editForm.role_ids"
                        :data="roleTree"
                        multiple
                        show-checkbox
                        check-strictly
                        check-on-click-node
                        class="user-page__field"
                    />
                </el-form-item>
                <el-form-item label="所属部门">
                    <el-tree-select
                        v-model="editForm.department_ids"
                        :data="departmentTree"
                        multiple
                        show-checkbox
                        check-on-click-node
                        class="user-page__field"
                    />
                </el-form-item>
                <el-form-item label="密码" prop="password_hash">
                    <el-input
                        v-model="editForm.password_hash"
                        type="password"
                        show-password
                        placeholder="新增用户时必填，修改用户时留空表示不改"
                    />
                </el-form-item>
            </el-form>
        </EntityDrawer>
    </div>
</template>

<style scoped lang="scss">
.user-page {
    display: grid;
    gap: 16px;
}

.user-page__search {
    display: flex;
    flex-wrap: wrap;
    gap: 12px 0;
}

.user-page__tags {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
}

.user-page__pagination {
    display: flex;
    justify-content: flex-end;
}

.user-page__field {
    width: 100%;
}
</style>
