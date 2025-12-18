import { request, BaseApi } from "@/apis/request.js";

export class UserApi extends BaseApi {
    static url = "/user";

    static async get_tree_select(params) {
        // params 可以指定部门
        return request.get(`${this.url}/tree_select`, { params });
    }
}

export class LoginApi extends BaseApi {
    static url = "/auth";

    static async login(data) {
        return request.post("/auth/login", data);
    }

    static async profile() {
        return request.get("/profile");
    }

    static async logout() {
        return request.post("/logout");
    }

    static async re_password(data) {
        return request.post("/re_password", data);
    }

    static async get_menu(params) {
        return request.get("/auth/menu", { params });
    }
}

export class RightsApi extends BaseApi {
    static url = "/rights";

    static async get_tree_table(params) {
        return request.get(`${this.url}/tree_table`, { params });
    }

    static async get_tree(params) {
        return request.get(`${this.url}/tree`, { params });
    }
}

export class DepartmentApi extends BaseApi {
    static url = "/department";

    static async getDepartmentTreeSelect(params) {
        return request.get(`${this.url}/tree_select`, { params });
    }
}

export class RoleApi extends BaseApi {
    static url = "/role";

    static async get_role_tree(params) {
        return request.get(`${this.url}/tree_select`, { params });
    }

    static async get_role_permission(rid) {
        return request.get(`${this.url}/role_rights/${rid}`);
    }

    static async put_role_permission(rid, data) {
        return request.put(`${this.url}/role_rights/${rid}`, data);
    }
}

export class DictApi extends BaseApi {
    static url = "/dict";

    static async search_dict(params) {
        return request.get(`${this.url}/search`, { params });
    }

    static async tags_options() {
        return this.search_dict({ dict_code: "tags_options" });
    }

    static async batch_options() {
        return this.search_dict({ dict_code: "batch" });
    }
}

export class UploadApi extends BaseApi {
    static url = "/upload";

    static async delete_order_img(data) {
        return request.put(`${this.url}/order_img`, data);
    }
}
