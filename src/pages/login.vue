<script setup>
import { LoginApi } from "@/apis/admin/index.js";
import { useUserStore } from "@/stores/useUserStore.js";
import { useRoute } from "vue-router";
import { onMounted, reactive, ref, watch } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();

function loginHooks() {
    const userStore = useUserStore();
    const route = useRoute();

    const form = reactive({});
    const rules = ref({});
    const loading = ref(false);
    const remember = ref(true);
    const onSubmit = async () => {
        // 登录成功
        const r_json = await LoginApi.login(form);
        userStore.setUser(r_json.data);
        await router.push({ path: route.query.next || "/" });
    };
    return { form, rules, onSubmit, loading, remember };
}

const { form, rules, onSubmit, loading, remember } = loginHooks();
watch(form, old => {
    if (remember.value) {
        localStorage.setItem("remember", JSON.stringify(form));
    } else {
        localStorage.removeItem("remember");
    }
});
onMounted(async () => {
    Object.assign(form, JSON.parse(localStorage.getItem("remember") || "{}"));
});

// 开发环境自动填充（方便测试）
if (process.env.NODE_ENV === "development") {
    form.mobile = "18675867241";
    form.password = "123456";
}
</script>

<template>
    <div class="login-container min-h-screen">
        <div class="login-weaper animated bounceInDown">
            <div class="login-logo">
                <img src="/favicon.ico" alt="" />
            </div>
            <p class="login-tip mb-3">Simple Admin Ele</p>
            <div class="login-border">
                <div class="login-main">
                    <el-form :model="form" :rules="rules" ref="formRef">
                        <el-form-item prop="phone">
                            <el-input v-model.trim="form.mobile" placeholder="请输入电话号码">
                                <template #prefix>
                                    <el-icon>
                                        <Icon
                                            icon="material-symbols-light:phone-android-outline-rounded"
                                            class="text-xl"
                                        />
                                    </el-icon>
                                </template>
                            </el-input>
                        </el-form-item>
                        <el-form-item prop="password">
                            <el-input
                                type="password"
                                show-password
                                v-model.trim="form.password"
                                placeholder="请输入密码"
                            >
                                <template #prefix>
                                    <el-icon>
                                        <Icon
                                            icon="material-symbols:lock-outline"
                                            class="text-xl"
                                        ></Icon>
                                    </el-icon>
                                </template>
                            </el-input>
                        </el-form-item>
                        <el-form-item prop="">
                            <el-checkbox v-model="remember" label="记住账号" size="small" />
                        </el-form-item>
                        <el-form-item>
                            <el-button
                                round
                                class="mt-3 w-full"
                                type="primary"
                                @click="onSubmit"
                                :loading="loading"
                                >登 录
                            </el-button>
                        </el-form-item>
                    </el-form>
                    <div class="login-menu">
                        <!--            <a href="#">扫码登陆</a>-->
                        <!--						<a href="#">账号密码</a>-->
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped lang="scss">
.login-copyright {
    color: #999;
    width: 100%;
    position: fixed;
    bottom: 30px;
    text-align: center;
}

@keyframes animate-cloud {
    from {
        background-position: 600px 100%;
    }

    to {
        background-position: 0 100%;
    }
}

.login-container {
    background-color: #f0f2f5;
    display: flex;
    align-items: center;
    position: relative;
    width: 100%;
    height: 100%;
    margin: 0 auto;
    background: #049ec4;
    animation: animate-cloud 20s linear infinite;
}

.login-tip {
    color: #409eff;
    text-align: center;
    font-weight: 700;
    font-size: 16px;
}

.login-logo {
    overflow: hidden;
    width: 110px;
    height: 110px;
    margin: -50px auto 20px auto;
    border-radius: 50%;
    -webkit-box-shadow: 0 4px 40px rgba(0, 0, 0, 0.07);
    box-shadow: 0 4px 40px rgba(0, 0, 0, 0.07);
    padding: 10px;
    background-color: #fff;
    z-index: 1;
    position: relative;
    box-sizing: border-box;
    padding: 20px;

    img {
        width: 100%;
    }
}

.login-weaper {
    position: relative;
    margin: 0 auto;
    width: 380px;
    padding: 0 40px;
    box-sizing: border-box;
    box-shadow: 0 7px 25px rgba(0, 0, 0, 0.08);
    background-color: #fff;
    border-radius: 3px;
}

.login-left,
.login-border {
    padding: 20px 0 40px 0;
    position: relative;
    align-items: center;
    display: flex;
}

.login-left {
    border-top-left-radius: 5px;
    border-bottom-left-radius: 5px;
    justify-content: center;
    flex-direction: column;
    background-color: #409eff;
    color: #fff;
    float: left;
    width: 50%;
    position: relative;
}

.login-left .img {
    width: 140px;
}

.login-left .title {
    margin-top: 60px;
    text-align: center;
    color: #fff;
    font-weight: 300;
    letter-spacing: 2px;
    font-size: 25px;
}

.login-border {
    border-left: none;
    border-top-right-radius: 5px;
    border-bottom-right-radius: 5px;
    color: #fff;
    background-color: #fff;
    width: 100%;
    float: left;
    box-sizing: border-box;
}

.login-main {
    margin: 0 auto;
    width: 100%;
    box-sizing: border-box;
}

.login-main > h3 {
    margin-bottom: 20px;
}

.login-main > p {
    color: #76838f;
}

.login-title {
    color: #333;
    margin-bottom: 30px;
    font-weight: 500;
    font-size: 22px;
    text-align: center;
    letter-spacing: 4px;
}

.login-select {
    input {
        color: #333;
        font-size: 14px;
        font-weight: 400;
        border: none;
        text-align: center;
    }
}

.login-menu {
    margin-top: 40px;
    width: 100%;
    text-align: center;

    a {
        color: #409eff;
        font-weight: 700;
        font-size: 12px;
        margin: 0px 8px;
    }
}
</style>
