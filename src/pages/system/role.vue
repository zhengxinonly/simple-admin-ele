<script setup>
import { RightsApi, RoleApi } from "@/apis/admin/index.js";
import { onMounted, reactive, ref } from "vue";
import { useTableCurd } from "@/composables/useTableHook.js";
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
} = useTableCurd(RoleApi);

onMounted(async () => {
    refresh();
});

function authorizeHoos() {
    const authorizeDrawerRef = ref(null);
    const authorizeData = reactive({});
    const permission_tree_data = reactive([]);
    const permission_tree_ref = ref(null);

    const onAuthorize = row => {
        authorizeDrawerRef.value.show();
        if (permission_tree_data.length === 0) {
            // 加载所有的权限
            RightsApi.get_list_with_tree().then(res => {
                permission_tree_data.push(...res.data);
            });
        }
        // 设置当前角色的权限
        RoleApi.get_role_permission(row.id).then(res => {
            permission_tree_ref.value.setCheckedKeys(res.data, false);
        });
        authorizeData.name = row.name;
        authorizeData.id = row.id;
    };

    const onAuthorizeSubmit = () => {
        let ids = permission_tree_ref.value.getCheckedKeys(false);
        let ids2 = permission_tree_ref.value.getHalfCheckedKeys(false);
        ids.push(...ids2);

        // roleApi
        RoleApi.put_role_permission(authorizeData.id, { rights_ids: ids }).then(function (res) {
            authorizeDrawerRef.value.hide();
        });
    };
    return {
        authorizeDrawerRef,
        onAuthorize,
        authorizeData,
        permission_tree_data,
        permission_tree_ref,
        onAuthorizeSubmit,
    };
}

const {
    authorizeDrawerRef,
    onAuthorize,
    authorizeData,
    permission_tree_data,
    permission_tree_ref,
    onAuthorizeSubmit,
} = authorizeHoos();

const defaultProps = {
    children: "children",
    label: "label",
};
</script>

<template>
    <div>
        角色管理
        <data-table :page="page">
            <template v-slot:header>
                <!--        <el-button class="my-3" type="primary" @click="onCreate">新增用户</el-button>-->
                <el-button class="my-3" type="primary" @click="onCreate">新增用户</el-button>
            </template>

            <el-table :data="dataList" border style="width: 100%">
                <el-table-column prop="id" label="角色 ID" width="80" />
                <el-table-column prop="name" label="角色名" />
                <el-table-column prop="code" label="角色标识" />
                <el-table-column prop="desc" label="角色描述" />

                <el-table-column label="操作" width="250" fixed="right">
                    <template #default="scope">
                        <el-button size="small" @click="onAuthorize(scope.row)" type="success"
                            >授权</el-button
                        >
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
                <el-form-item label="角色名" prop="name">
                    <el-input v-model="editData.name" />
                </el-form-item>
                <el-form-item label="角色标识" prop="code">
                    <el-input v-model="editData.code" />
                </el-form-item>
                <el-form-item label="角色描述" prop="desc">
                    <el-input type="textarea" v-model="editData.desc" />
                </el-form-item>
            </el-form>
        </form-drawer>

        <!--角色授权-->
        <form-drawer ref="authorizeDrawerRef" title="角色授权" @on-submit="onAuthorizeSubmit">
            <el-form :model="authorizeData" label-width="auto">
                <el-form-item label="当前角色">
                    <el-input v-model="authorizeData.name" disabled></el-input>
                </el-form-item>
                <el-form-item label="角色授权">
                    <el-tree
                        ref="permission_tree_ref"
                        style="max-width: 600px"
                        :data="permission_tree_data"
                        show-checkbox
                        node-key="id"
                        default-expand-all
                        :props="defaultProps"
                    />
                </el-form-item>
            </el-form>
        </form-drawer>
    </div>
</template>

<style scoped></style>
