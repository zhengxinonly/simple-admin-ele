import { reactive, ref, watch } from "vue";
import { rmValue } from "@/utils/tools.js";
import { ElMessageBox } from "element-plus";
import { isEmpty } from "lodash";

export const useTable = api => {
    const dataList = ref([]);
    const page = reactive({
        page: 1,
        size: 10,
        total: 0,
    });
    let refresh = async params => {
        const response = await api.getList(params);
        dataList.value = response.data;
        page.total = response.total;
    };
    const setRefresh = newRefresh => {
        refresh = newRefresh;
    };

    watch([() => page.size, () => page.page], () => {
        refresh({ ...page, ...searchData });
    });

    const searchData = reactive({});
    const handlerSearch = async params => {
        if (isEmpty(searchData)) return;
        page.page = 1;
        refresh({ ...page, ...searchData });
    };
    const handlerReset = () => {
        rmValue(searchData);
        page.page = 1;
        page.total = 0;
        refresh({ ...page, ...searchData });
    };

    return {
        dataList,
        refresh,
        page,
        setRefresh,
        searchData,
        handlerSearch,
        handlerReset,
    };
};

export const useTableCurd = api => {
    const { dataList, refresh, page, setRefresh, searchData, handlerSearch, handlerReset } =
        useTable(api);

    const drawerRef = ref(null);
    const formRef = ref(null);
    const rules = ref({});
    const editData = reactive({});

    const onCreate = () => {
        rmValue(editData);
        drawerRef.value.show();
    };

    const onEdit = row => {
        Object.keys(editData).forEach(key => (editData[key] = undefined));
        Object.assign(editData, row);

        drawerRef.value.show();
    };

    const onDelete = async row => {
        ElMessageBox.confirm("数据删除之后不可恢复。您是否需要继续？", "警告", {
            confirmButtonText: "确定",
            cancelButtonText: "取消",
            type: "error",
        })
            .then(async () => {
                await api.delete(row.id);
                refresh({ ...page, ...searchData });
            })
            .catch(() => {});
    };

    const onSubmit = () => {
        formRef.value.validate(async valid => {
            if (!valid) {
                return false;
            }
            let exec_func = editData.id === undefined ? "post" : "put";
            await api[exec_func](editData);
            drawerRef.value.hide();
            refresh({ ...page, ...searchData });
        });
    };
    return {
        dataList,
        refresh,
        page,
        setRefresh,
        searchData,
        handlerSearch,
        handlerReset,
        /* curd */
        drawerRef,
        editData,
        rules,
        onEdit,
        onDelete,
        onCreate,
        onSubmit,
        formRef,
    };
};
