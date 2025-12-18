<script setup>
import { RightsApi } from "@/apis/admin/index.js";
import { useTableCurd } from "@/composables/useTableHook.js";
import { onMounted, ref } from "vue";
import SearchForm from "@/components/SearchForm.vue";
import DataTable from "@/components/DataTable.vue";
import FormDrawer from "@/components/FormDrawer.vue";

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
} = useTableCurd(RightsApi);

onMounted(async () => {
    refresh();
});

const multipleSelection = ref([]);

const handleSelectionChange = val => {
    multipleSelection.value = val;
};
</script>

<template>
    <div>
        权限管理
        <search-form @onSearch="handlerSearch" @onReset="handlerReset">
            <el-form :inline="true" :model="searchData" class="demo-form-inline">
                <el-row :gutter="20">
                    <el-col :xs="24" :sm="12" :md="8" :lg="6" :xl="4">
                        <el-form-item label="" prop="username">
                            <el-input
                                v-model="searchData.name"
                                placeholder="请输入权限名"
                            ></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :xs="24" :sm="12" :md="8" :lg="6" :xl="4">
                        <el-form-item label="" prop="mobile">
                            <el-input
                                v-model.trim="searchData.code"
                                placeholder="请输入权限标识"
                            ></el-input>
                        </el-form-item>
                    </el-col>
                </el-row>
            </el-form>
        </search-form>

        <data-table :page="page">
            <template v-slot:header>
                <el-button class="my-3" type="primary" @click="onCreate">新增权限</el-button>
            </template>

            <el-table
                :data="dataList"
                border
                row-key="id"
                @selection-change="handleSelectionChange"
                style="width: 100%"
            >
                <el-table-column fixed type="selection" width="60" />
                <el-table-column fixed prop="name" label="权限名" width="180" />
                <el-table-column prop="id" label="权限 ID" width="80" show-overflow-tooltip />
                <el-table-column prop="code" label="权限标识" width="150" show-overflow-tooltip />
                <el-table-column prop="sort" label="排序" width="60" />
                <el-table-column prop="type" label="权限类型" width="100" />
                <el-table-column prop="url" label="路径地址" width="300" show-overflow-tooltip />
                <el-table-column prop="pid" label="父级 ID" />
                <el-table-column prop="open_type" label="打开方式" width="100" />
                <el-table-column prop="icon_sign" label="图标" width="500" show-overflow-tooltip />
                <el-table-column label="操作" width="160" fixed="right">
                    <template #default="scope">
                        <!--            <el-button size="small" @click="onAuthorize(scope.row)" type="success">授权</el-button>-->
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
            :title="editData.id ? '修改权限' : '新增权限'"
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
                <el-form-item label="权限名" prop="name">
                    <el-input v-model="editData.name" />
                </el-form-item>
                <el-form-item label="权限标识" prop="code">
                    <el-input v-model="editData.code" />
                </el-form-item>
                <el-form-item label="权限类型" prop="type">
                    <el-input v-model="editData.type" />
                </el-form-item>
                <el-form-item label="路径地址" prop="url">
                    <el-input v-model="editData.url" />
                </el-form-item>
                <el-form-item label="图标" prop="icon_sign">
                    <el-input v-model="editData.icon_sign" />
                </el-form-item>
                <el-form-item label="排序" prop="sort">
                    <el-input v-model.number="editData.sort" />
                </el-form-item>
                <el-form-item label="打开方式" prop="open_type">
                    <el-input v-model="editData.open_type" />
                </el-form-item>
                <el-form-item label="父级 ID" prop="sort">
                    <el-input v-model="editData.pid" />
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
