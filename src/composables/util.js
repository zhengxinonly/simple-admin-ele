import { ElMessageBox, ElNotification, ElMessage } from "element-plus";

export function toast(message, type = "success", dangerouslyUseHTMLString = false) {
    ElNotification({
        message,
        type,
        dangerouslyUseHTMLString,
        duration: 3000,
    });
}

export function message(message, type = "success", dangerouslyUseHTMLString = false) {
    ElMessage({
        message,
        type,
        dangerouslyUseHTMLString,
        duration: 3000,
    });
}

export function showModal(content = "提示内容", type = "warning", title = "") {
    return ElMessageBox.confirm(content, title, {
        confirmButtonText: "确认",
        cancelButtonText: "取消",
        type,
    });
}
