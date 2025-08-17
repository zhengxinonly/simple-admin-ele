import { defineStore } from "pinia";

export const useUserStore = defineStore("user-store", {
    state: () => {
        return {
            id: 0,
            mobile: "",
            username: "",

            role_name: [],
            role_code: [],
            role_rights: [],

            access_token: "",
            refresh_token: "",
        };
    },
    getters: {},
    actions: {
        isLogin() {
            return this.access_token !== "";
        },
        setUser(user) {
            this.id = user.id;
            this.mobile = user.mobile;
            this.username = user.username;

            this.role_name = user.role_name;
            this.role_code = user.role_code;
            this.role_rights = user.role_rights;

            this.access_token = user.access_token;
            this.refresh_token = user.refresh_token;
        },
        clear() {
            this.id = 0;
            this.mobile = "";
            this.username = "";

            this.role_code = [];
            this.role_name = [];
            this.role_rights = [];

            this.access_token = "";
            this.refresh_token = "";
        },
        hasRights(rights) {
            return this.role_rights.includes(rights);
        },
        hasRoleCode(role_code) {
            return this.role_code.includes(role_code);
        },
        handlerAsideWidth() {
            this.asideWidth = this.asideWidth === "250px" ? "64px" : "250px";
        },
    },
    persist: {
        storage: localStorage,
    },
});
