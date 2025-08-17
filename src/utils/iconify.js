/**
 * Iconify 图标工具类
 * 提供常用图标配置和使用方法
 */

// 常用图标映射
export const COMMON_ICONS = {
    // 基础图标
    home: "mdi:home",
    user: "mdi:account",
    users: "mdi:account-group",
    settings: "mdi:settings",
    dashboard: "mdi:view-dashboard",

    // 操作图标
    add: "mdi:plus",
    edit: "mdi:pencil",
    delete: "mdi:delete",
    view: "mdi:eye",
    search: "mdi:magnify",
    refresh: "mdi:refresh",
    save: "mdi:content-save",
    cancel: "mdi:close",

    // 状态图标
    success: "mdi:check-circle",
    error: "mdi:alert-circle",
    warning: "mdi:alert",
    info: "mdi:information",
    loading: "mdi:loading",

    // 系统图标
    menu: "mdi:menu",
    close: "mdi:close",
    arrow_left: "mdi:arrow-left",
    arrow_right: "mdi:arrow-right",
    arrow_up: "mdi:arrow-up",
    arrow_down: "mdi:arrow-down",

    // 文件图标
    file: "mdi:file",
    folder: "mdi:folder",
    download: "mdi:download",
    upload: "mdi:upload",

    // 通信图标
    email: "mdi:email",
    phone: "mdi:phone",
    message: "mdi:message",
    notification: "mdi:bell",
};

// 图标大小预设
export const ICON_SIZES = {
    xs: "text-xs",
    sm: "text-sm",
    base: "text-base",
    lg: "text-lg",
    xl: "text-xl",
    "2xl": "text-2xl",
    "3xl": "text-3xl",
    "4xl": "text-4xl",
};

// 图标颜色预设
export const ICON_COLORS = {
    primary: "text-blue-500",
    success: "text-green-500",
    warning: "text-yellow-500",
    danger: "text-red-500",
    info: "text-blue-400",
    secondary: "text-gray-500",
    dark: "text-gray-800",
    light: "text-gray-300",
};

/**
 * 获取图标名称
 * @param {string} iconKey - 图标键名
 * @returns {string} 完整的图标名称
 */
export function getIcon(iconKey) {
    return COMMON_ICONS[iconKey] || iconKey;
}

/**
 * 生成图标类名
 * @param {string} size - 图标大小
 * @param {string} color - 图标颜色
 * @param {string} extraClass - 额外的类名
 * @returns {string} 完整的类名字符串
 */
export function getIconClass(size = "base", color = "secondary", extraClass = "") {
    const sizeClass = ICON_SIZES[size] || size;
    const colorClass = ICON_COLORS[color] || color;
    return `${sizeClass} ${colorClass} ${extraClass}`.trim();
}

/**
 * 图标组件配置
 * @param {string} icon - 图标名称或键名
 * @param {string} size - 图标大小
 * @param {string} color - 图标颜色
 * @param {string} extraClass - 额外的类名
 * @returns {object} 图标组件的props
 */
export function createIconProps(icon, size = "base", color = "secondary", extraClass = "") {
    return {
        icon: getIcon(icon),
        class: getIconClass(size, color, extraClass),
    };
}

// 导出默认配置
export default {
    COMMON_ICONS,
    ICON_SIZES,
    ICON_COLORS,
    getIcon,
    getIconClass,
    createIconProps,
};
