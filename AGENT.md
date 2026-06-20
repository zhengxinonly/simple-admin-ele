# AGENT Notes

## 项目定位

`simple-admin-ele` 是 Vue 3 + Element Plus 中后台前端项目，源码位于 `src`，按统一的路由、菜单、权限、接口和状态管理约定扩展业务页面。

## 技术栈

- 项目技术栈：Vue 3 + Vite + Vue Router + Pinia + Element Plus + Axios + Tailwind CSS 4
- 源码目录：`src`
- 路径别名统一使用 `@`
- 构建工具使用 `vite: npm:rolldown-vite@7.3.1`
- Iconify 在 `src/main.ts` 全局注册为 `Icon` 组件
- 代码按模块分层到：
  - `api`
  - `router`
  - `stores`
  - `layouts`
  - `views`
  - `components`
  - `types`
  - `styles`

## 功能范围

- 登录认证
- 路由守卫
- 菜单与权限联动
- 二级侧边栏菜单
- 后台头部、标签栏和布局壳子
- 公共页面骨架：
  - `PageHeader`
  - `TableSection`
  - `EntityDrawer`
- 系统管理页面：
  - 用户管理
  - 角色管理
  - 权限管理
  - 部门管理
  - 字典管理

## 当前约定

- 内部导入统一使用 `@/...`
- API 层按模块拆分到 `src/api/modules/*`
- 路由配置是菜单和权限的主数据源
- 页面权限使用 `route.meta.permission`
- 按钮级权限复用 `permission_codes`
- 前端内部字段使用驼峰，后端接口字段保留后端语义
- 登录响应只接受后端标准字段 `permission_codes`
- 图标统一使用 Iconify

## 目录说明

- `src/api/http.ts`：Axios 实例、请求拦截、错误处理
- `src/api/modules/*`：各业务模块 API
- `src/router/*`：路由、守卫、菜单构建
- `src/stores/*`：认证、用户、菜单、缓存状态
- `src/layouts/admin/*`：后台框架壳子
- `src/views/*`：页面
- `src/components/business/*`：公共业务组件

## 架构约定

- 路由是菜单、页面入口和页面级权限的主配置源
- 菜单通过路由 `meta` 自动生成
- 页面级权限写在 `route.meta.permission`
- 菜单分组使用 `menuGroup`、`menuGroupTitle`、`menuGroupOrder`、`menuGroupIcon`
- 页面排序使用 `order`
- 登录后使用后端返回的 `permission_codes` 过滤菜单和页面访问
- 请求层集中在 `src/api/http.ts`，业务接口按模块放到 `src/api/modules/*`
- 请求层不要直接依赖页面组件和路由实例

当前页面级权限码：

- 用户管理：`ums:users`
- 角色管理：`ums:roles`
- 权限管理：`ums:permissions`
- 部门管理：`ums:departments`
- 字典管理：`ums:permissions:dicts`

## Iconify 约定

- 依赖：`@iconify/vue`、`@iconify/json`
- 全局组件：`Icon`
- 基础用法：`<Icon icon="material-symbols:refresh" />`
- 菜单图标优先写入路由 `meta.menuGroupIcon`
- 普通按钮和布局图标直接使用 Iconify 图标名
- 推荐优先使用 `material-symbols`、`material-symbols-light` 图标集
- 不新增额外图标工具封装

## 开发约定

- 新增页面优先走现有布局和公共组件
- 新增 API 优先放入对应模块文件
- 菜单、权限、路由只维护一套语义，不要再写多份独立配置
- 路由和页面命名优先使用复数资源名
- 不要在页面里散落鉴权跳转逻辑
- 不要新增相对路径本地导入，统一使用 `@`
- 权限命名统一使用 `permission / permissions / permission_codes`

## 后端契约

- 登录接口使用 `/api/v1/auth/login`
- 当前用户信息依赖后端 `permission_codes`
- 系统管理页面对应后端资源：
  - `/users`
  - `/roles`
  - `/permissions`
  - `/departments`
  - `/dicts`

## 待完善项

1. 补按钮级权限：先实现 `hasPermission('ums:users:create')`，重复度高后再补 `v-permission`
2. 做构建拆包优化，降低主包体积
3. 补 `vue-tsc`、ESLint、基础校验脚本和 CI
4. 优化后台视觉细节
5. 新增模块复用现有布局、API 和 store 约定
