<script setup>
import { DepartmentApi } from "@/apis/admin/index.js";
import { useTableCurd } from "@/composables/useTableHook.js";
import { onMounted } from "vue";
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
} = useTableCurd(DepartmentApi);

onMounted(async () => {
    refresh();
});
</script>

<template>
    <div>
        部门管理
        <data-table :page="page">
            <template v-slot:header>
                <!--        <el-button class="my-3" type="primary" @click="onCreate">新增用户</el-button>-->
                <el-button class="my-3" type="primary" @click="onCreate">新增部门</el-button>
            </template>

            <el-table :data="dataList" border style="width: 100%" row-key="id">
                <!--				<el-table-column type="index" width="60" label="序号">-->
                <!--					<template #default="{ $index }">-->
                <!--						{{ (page.page - 1) * page.size + $index + 1 }}-->
                <!--					</template>-->
                <!--				</el-table-column>-->
                <el-table-column fixed type="selection" width="60" />
                <el-table-column prop="name" label="部门名" width="200" />
                <el-table-column prop="id" label="部门 ID" width="80" />
                <el-table-column prop="leader" label="负责人" width="200" />

                <el-table-column prop="enable" label="部门状态" width="82">
                    <template #default="scope">
                        <el-tag :type="scope.row.is_disable ? 'danger' : 'success'"
                            >{{ scope.row.is_disable ? "禁用" : "启用" }}
                        </el-tag>
                    </template>
                </el-table-column>
                <el-table-column prop="create_at" label="创建时间" width="170" />
                <el-table-column prop="pid" label="上级部门 ID" width="120" />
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
                <el-form-item label="部门名" prop="name">
                    <el-input v-model="editData.name" />
                </el-form-item>
                <el-form-item label="部门负责人" prop="leader">
                    <el-input v-model="editData.leader" />
                </el-form-item>
                <el-form-item label="上级部门 ID" prop="pid">
                    <el-input v-model="editData.pid" />
                </el-form-item>
            </el-form>
        </form-drawer>
    </div>
</template>

<style scoped></style>
