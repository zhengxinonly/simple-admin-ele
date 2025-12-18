import axios from "axios";
import { baseURL } from "~/composables/constant.js";
import { ElNotification } from "element-plus";
import { useRouter } from "vue-router";
import { useUserStore } from "@/stores/useUserStore.js";

const router = useRouter();

export const request = axios.create({
    baseURL: baseURL,
});

request.interceptors.request.use(
    function (config) {
        const userStore = useUserStore();
        // 用户的权限
        if (userStore.isLogin()) {
            config.headers["Authorization"] = userStore.access_token;
        }
        return config;
    },
    function (error) {
        // 对请求错误做些什么
        return Promise.reject(error);
    }
);

// 异常处理
request.interceptors.response.use(
    function (response) {
        if (response.status === 200) {
            // 获取服务器返回的真实数据
            const data = response.data;
            if (response.config.method !== "get") {
                ElNotification.success(data.msg);
            }
            return data;
        }
    },
    function (error) {
        const userStore = useUserStore();
        if (error.response.status === 403) {
            console.log(error.response);
            if (error.response.data.code === 403001 || error.response.data.code === 403003) {
                userStore.clear();
                ElNotification.error(error.response.data.msg);
                router.push("/login");
                return;
            }
            ElNotification.error("访问权限禁止");
            // userStore.access_token = ""
            return;
        }
        if (error.response.status === 401) {
            if (error.response.data.code === 4011) {
                ElNotification.error("Token 已经过期，请重新登录");
                userStore.access_token = "";
                userStore.refresh_token = "";
            } else {
                ElNotification.error(error.response.data.msg);
            }

            return Promise.reject(error);
        }

        // 对响应错误做点什么
        const msg = error.response.data.msg || "请求失败";

        ElNotification.error(msg);

        return Promise.reject(error);
    }
);

export class BaseApi {
    // 类属性，用于存储 URL
    static url = "";

    static async getList(params) {
        return request.get(this.url, { params });
    }

    static async deleteList(params) {
        return request.delete(this.url, { params });
    }

    static async post(data) {
        return request.post(this.url, data);
    }

    static async put(data) {
        return request.put(this.url, data);
    }

    static async get(id) {
        return request.get(`${this.url}/${id}`);
    }

    static async delete(id) {
        return request.delete(`${this.url}/${id}`);
    }
}
