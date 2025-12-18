import { useRouter } from "vue-router";
import { reactive, ref } from "vue";
import { showModal, toast } from "@/composables/util.js";
import { LoginApi } from "@/apis/admin/index.js";
import { useUserStore } from "@/stores/useUserStore.js";

export function useRePassword() {
    const userStore = useUserStore();
    const router = useRouter();
    const formDrawerRef = ref(null);
    const form = reactive({
        oldPassword: "",
        newPassword: "",
        rePassword: "",
    });
    const rules = {
        old_password: [
            {
                required: true,
                message: "旧密码不能为空",
                trigger: "blur",
            },
        ],
        new_password: [
            {
                required: true,
                message: "新密码不能为空",
                trigger: "blur",
            },
        ],
        re_password: [
            {
                required: true,
                message: "确认密码不能为空",
                trigger: "blur",
            },
        ],
    };
    const formRef = ref(null);
    const onSubmit = () => {
        formRef.value.validate(valid => {
            if (!valid) {
                return false;
            }
            formDrawerRef.value.showLoading();
            LoginApi
                .rePassword(form)
                .then(res => {
                    toast("修改密码成功，请重新登录");

                    userStore.clear();
                    // 跳转回登录页
                    router.push({ path: "/login" }).then(() => {
                        location.reload();
                    });
                })
                .finally(() => {
                    formDrawerRef.value.hideLoading();
                });
        });
    };
    // 新增打开窗口的方法
    const openRePasswordForm = () => formDrawerRef.value.show();

    return {
        formDrawerRef,
        form,
        rules,
        formRef,
        onSubmit,
        openRePasswordForm,
    };
}

export function useLogout() {
    function handleLogout() {
        showModal("是否要退出登录？").then(res => {
            const userStore = useUserStore();
            const router = useRouter();
            userStore.clear();
            localStorage.removeItem("tabList");
            // 跳转回登录页
            router.push({ path: "/" });
            // 提示退出登录成功
            toast("退出登录成功");
        });
    }

    return {
        handleLogout,
    };
}
