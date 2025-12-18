<script setup>
import { DictApi } from "@/apis/admin/index.js";
import { useTableCurd } from "@/composables/useTableHook.js";
import { onMounted } from "vue";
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
} = useTableCurd(DictApi);

onMounted(async () => {
    refresh();
});
</script>

<template>
    <div>
        数据字典
        <!--搜索表单-->
        <search-form @onSearch="handlerSearch" @onReset="handlerReset">
            <el-form :inline="true" :model="searchData" class="demo-form-inline">
                <el-row :gutter="20">
                    <el-col :xs="24" :sm="12" :md="8" :lg="6" :xl="4">
                        <el-form-item label="">
                            <el-input
                                v-model="searchData.dict_code"
                                placeholder="请输入字典编码"
                            ></el-input>
                        </el-form-item>
                    </el-col>
                </el-row>
            </el-form>
        </search-form>

        <!--数据表格-->
        <data-table :page="page">
            <template v-slot:header>
                <el-button class="my-3" type="primary" @click="onCreate">新增字典</el-button>
            </template>

            <el-table :data="dataList" border style="width: 100%">
                <el-table-column type="index" width="60" label="序号">
                    <template #default="{ $index }">
                        {{ (page.page - 1) * page.size + $index + 1 }}
                    </template>
                </el-table-column>
                <el-table-column prop="id" label="ID" width="80" />
                <el-table-column prop="dict_code" label="字典编码" width="150" />
                <el-table-column prop="dict_sort" label="字典排序" />
                <el-table-column prop="dict_label" label="字典标签" width="150" />
                <el-table-column prop="dict_value" label="字典键值" width="150" />
                <el-table-column prop="dict_type" label="字典类型" />
                <el-table-column prop="is_default" label="默认显示" />
                <el-table-column prop="describe" label="字典描述" />

                <el-table-column label="操作" width="250" fixed="right">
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
            :title="editData.id ? '修改角色' : '新增角色'"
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
                <el-form-item label="字典编码" prop="dict_code">
                    <el-input v-model="editData.dict_code" />
                </el-form-item>
                <el-form-item label="字典排序" prop="dict_sort">
                    <el-input v-model="editData.dict_sort" />
                </el-form-item>
                <el-form-item label="字典标签" prop="dict_label">
                    <el-input v-model="editData.dict_label" />
                </el-form-item>
                <el-form-item label="字典键值" prop="dict_value">
                    <el-input v-model="editData.dict_value" />
                </el-form-item>
                <el-form-item label="字典类型" prop="dict_type">
                    <el-input v-model="editData.dict_type" />
                </el-form-item>
                <el-form-item label="默认显示" prop="dict_type">
                    <el-switch v-model="editData.is_default" />
                </el-form-item>
                <el-form-item label="字典描述" prop="describe">
                    <el-input type="textarea" v-model="editData.describe" />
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
