import { request, BaseApi } from "~/apis/request.js";

class UserApi extends BaseApi {
    constructor() {
        super("/user");
    }

    getUserTreeSelect(params) {
        // params 可以指定部门
        return request.get(`${this.url}/tree_select`, { params });
    }
}

class LoginApi {
    constructor() {
        this.url = "/auth";
    }

    login(data) {
        return request.post("/auth/login", data);
    }

    isb_login(data) {
        return request.post("/school/login", data);
    }

    profile() {
        return request.get("/profile");
    }

    logout() {
        return request.post("/logout");
    }

    rePassword(data) {
        return request.post("/auth/re_password", data);
    }

    getMenu(params) {
        return request.get("/auth/menu", { params });
    }
}

class RightsApi extends BaseApi {
    constructor() {
        super("/rights");
    }

    getListWithTreeTable(params) {
        return request.get(`${this.url}/treetable`, { params });
    }

    get_list_with_tree(params) {
        return request.get(`${this.url}/tree`, { params });
    }

    fetchProductionRights() {
        return request.get("/rights/production");
    }
}

class DepartmentApi extends BaseApi {
    constructor() {
        super("/department");
    }

    getDepartmentTreeSelect(params) {
        return request.get(`${this.url}/tree_select`, { params });
    }
}

class RoleApi extends BaseApi {
    constructor() {
        super("/role");
    }

    get_role_tree(params) {
        return request.get(`${this.url}/tree_select`, { params });
    }

    get_role_permission(rid) {
        return request.get(`${this.url}/role_rights/${rid}`);
    }

    put_role_permission(rid, data) {
        return request.put(`${this.url}/role_rights/${rid}`, data);
    }
}

class DictApi extends BaseApi {
    constructor() {
        super("/dict");
    }

    search_dict(params) {
        return request.get(`${this.url}/search`, { params });
    }

    tags_options() {
        return this.search_dict({ dict_code: "tags_options" });
    }

    batch_options() {
        return this.search_dict({ dict_code: "batch" });
    }
}

class UploadApi extends BaseApi {
    constructor() {
        super("/upload");
    }

    delete_order_img(data) {
        return request.put(`${this.url}/order_img`, data);
    }
}

export const userApi = new UserApi();
export const loginApi = new LoginApi();
export const rightsApi = new RightsApi();
export const departmentApi = new DepartmentApi();
export const roleApi = new RoleApi();
export const dictApi = new DictApi();
export const uploadApi = new UploadApi();
