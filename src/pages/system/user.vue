<script setup>
import { userApi, departmentApi } from "~/apis/admin/index.js";
import { onMounted, ref } from "vue";
import { useSysStore } from "@/stores/useSysStore.js";
import { useTableCurd } from "@/composables/useTableHook.js";
import SearchForm from "@/components/SearchForm.vue";
import DataTable from "@/components/DataTable.vue";
import FormDrawer from "@/components/FormDrawer.vue";

const role_map = {};
const role_data = ref([]);

async function initRoleMap() {
    const sysStore = useSysStore();
    role_data.value = await sysStore.get_role_data();

    role_data.value.reduce((acc, item) => {
        acc[item.value] = item.label;
        return acc;
    }, role_map);
}

const select_data = ref(null);
const tree_data = ref([]);
onMounted(async () => {
    const response = await departmentApi.getDepartmentTreeSelect();
    tree_data.value = response.data;
});

onMounted(async () => {
    refresh();

    await initRoleMap();
});

const {
    dataList,
    page,
    refresh,
    setRefresh,
    searchData,
    handlerSearch,
    handlerReset,

    drawerRef,
    editData,
    rules,
    onEdit,
    onDelete,
    onCreate,
    onSubmit,
    formRef,
} = useTableCurd(userApi);

const validatePhoneNumber = (rule, value, callback) => {
    const regex = /^1[3-9]\d{9}$/; // 中国大陆手机号码正则表达式
    if (!value) {
        return callback(new Error("电话号码不能为空"));
    }
    if (!regex.test(value)) {
        return callback(new Error("请输入正确的电话号码"));
    }
    callback();
};

rules.value = {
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
            message: "电话号码",
            trigger: "blur",
        },
        {
            validator: validatePhoneNumber,
            trigger: "blur",
        },
    ],
    password_hash: [
        {
            required: true,
            message: "请输入密码",
            trigger: "blur",
        },
    ],
};
</script>

<template>
    <div>
        用户管理

        <!--搜索表单-->
        <search-form @onSearch="handlerSearch" @onReset="handlerReset">
            <el-form :inline="true" :model="searchData" class="demo-form-inline">
                <el-row :gutter="20">
                    <el-col :xs="24" :sm="12" :md="8" :lg="6" :xl="4">
                        <el-form-item label="" prop="username">
                            <el-input v-model="searchData.username" placeholder="请输入用户名" />
                        </el-form-item>
                    </el-col>
                    <el-col :xs="24" :sm="12" :md="8" :lg="6" :xl="4">
                        <el-form-item label="" prop="mobile">
                            <el-input v-model="searchData.mobile" placeholder="请输入手机号码" />
                        </el-form-item>
                    </el-col>
                </el-row>
            </el-form>
        </search-form>

        <!--数据表格-->
        <data-table :page="page">
            <template v-slot:header>
                <!--        <el-button class="my-3" type="primary" @click="onCreate">新增用户</el-button>-->
                <el-button class="my-3" type="primary" @click="onCreate">新增用户</el-button>
            </template>

            <el-table :data="dataList" border style="width: 100%">
                <el-table-column type="index" width="60" label="序号">
                    <template #default="{ $index }">
                        {{ (page.page - 1) * page.size + $index + 1 }}
                    </template>
                </el-table-column>
                <!--        <el-table-column prop="id" label="用户 ID" width="80"/>-->
                <el-table-column prop="username" label="用户名" />
                <el-table-column prop="mobile" label="电话号码" />
                <el-table-column prop="create_at" label="创建时间" width="170" />
                <el-table-column prop="is_disable" label="账户状态">
                    <template #default="scope">
                        <el-tag :type="scope.row.is_disable ? 'danger' : 'success'"
                            >{{ scope.row.is_disable ? "禁用" : "启用" }}
                        </el-tag>
                    </template>
                </el-table-column>
                <el-table-column label="角色信息">
                    <template #default="scope">
                        <el-tag :type="'primary'" v-for="item in scope.row.role_ids" class="m-1"
                            >{{ role_map[item] }}
                        </el-tag>
                    </template>
                </el-table-column>

                <el-table-column label="操作" width="160" fixed="right">
                    <template #default="scope">
                        <el-button size="small" @click="onEdit(scope.row)" type="primary"
                            >修改</el-button
                        >
                        <el-button size="small" @click="onDelete(scope.row)" type="danger"
                            >删除</el-button
                        >
                    </template>
                </el-table-column>
            </el-table>
        </data-table>

        <!--新增与修改表单-->
        <form-drawer
            ref="drawerRef"
            :title="editData.id ? '修改用户' : '新增用户'"
            destroyOnClose
            @on-submit="onSubmit"
        >
            <el-form
                :inline="false"
                label-width="120px"
                :model="editData"
                size="large"
                :rules="rules"
                ref="formRef"
            >
                <el-form-item label="ID" prop="id">
                    <el-input v-model="editData.id" disabled />
                </el-form-item>
                <el-form-item label="用户名" prop="username">
                    <el-input v-model="editData.username" />
                </el-form-item>
                <el-form-item label="电话" prop="mobile">
                    <el-input v-model="editData.mobile" />
                </el-form-item>
                <el-form-item label="账户状态" prop="is_disable">
                    <el-switch
                        v-model="editData.is_disable"
                        active-text="禁用"
                        inactive-text="启用"
                    />
                </el-form-item>
                <el-form-item label="创建时间" prop="create_at">
                    <el-date-picker
                        v-model="editData.create_at"
                        type="datetime"
                        value-format="YYYY-MM-DD HH:mm:ss"
                        placeholder="请选择日期"
                    />
                </el-form-item>
                <el-form-item label="用户角色">
                    <el-tree-select
                        v-model="editData.role_ids"
                        :data="role_data"
                        multiple
                        :render-after-expand="false"
                        show-checkbox
                        check-strictly
                        check-on-click-node
                    />
                </el-form-item>
                <el-form-item label="所属部门">
                    <el-tree-select
                        v-model="editData.department_ids"
                        :data="tree_data"
                        multiple
                        show-checkbox
                        check-on-click-node
                        :render-after-expand="false"
                        placeholder="请选择部门"
                    />
                </el-form-item>
                <el-form-item label="设置密码" prop="password_hash">
                    <el-input v-model="editData.password_hash" />
                </el-form-item>
            </el-form>
        </form-drawer>
    </div>
</template>

<style scoped>
.el-form-item {
    width: 100%;
}
</style>
