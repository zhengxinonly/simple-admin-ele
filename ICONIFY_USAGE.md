# Iconify 使用指南

本项目已集成 Iconify 图标库，提供了丰富的图标资源和便捷的使用方式。

## 📦 已安装的依赖

- `@iconify/vue` - Vue 3 的 Iconify 组件
- `@iconify/json` - 包含所有图标集的数据包

## 🚀 基础使用

### 1. 直接使用 Icon 组件

```vue
<template>
  <!-- 基础用法 -->
  <Icon icon="mdi:home" />
  
  <!-- 添加样式 -->
  <Icon icon="mdi:user" class="text-2xl text-blue-500" />
  
  <!-- 内联样式 -->
  <Icon icon="mdi:heart" style="color: red; font-size: 24px;" />
</template>
```

### 2. 使用工具类（推荐）

```vue
<script setup>
import { getIcon, getIconClass, createIconProps } from '@/utils/iconify.js'

// 使用预定义的图标
const homeIcon = getIcon('home') // 返回 'mdi:home'

// 生成图标类名
const iconClass = getIconClass('2xl', 'primary') // 返回 'text-2xl text-blue-500'

// 创建完整的图标属性
const userIconProps = createIconProps('user', 'lg', 'success')
</script>

<template>
  <!-- 使用预定义图标 -->
  <Icon :icon="homeIcon" class="text-xl" />
  
  <!-- 使用工具类生成的属性 -->
  <Icon v-bind="userIconProps" />
</template>
```

## 🎨 常用图标

### 基础图标
- `home` → `mdi:home` - 首页
- `user` → `mdi:account` - 用户
- `users` → `mdi:account-group` - 用户组
- `settings` → `mdi:settings` - 设置
- `dashboard` → `mdi:view-dashboard` - 仪表板

### 操作图标
- `add` → `mdi:plus` - 添加
- `edit` → `mdi:pencil` - 编辑
- `delete` → `mdi:delete` - 删除
- `view` → `mdi:eye` - 查看
- `search` → `mdi:magnify` - 搜索
- `refresh` → `mdi:refresh` - 刷新

### 状态图标
- `success` → `mdi:check-circle` - 成功
- `error` → `mdi:alert-circle` - 错误
- `warning` → `mdi:alert` - 警告
- `info` → `mdi:information` - 信息

## 🎯 样式配置

### 大小预设
```javascript
const ICON_SIZES = {
  xs: 'text-xs',     // 12px
  sm: 'text-sm',     // 14px
  base: 'text-base', // 16px
  lg: 'text-lg',     // 18px
  xl: 'text-xl',     // 20px
  '2xl': 'text-2xl', // 24px
  '3xl': 'text-3xl', // 30px
  '4xl': 'text-4xl', // 36px
}
```

### 颜色预设
```javascript
const ICON_COLORS = {
  primary: 'text-blue-500',
  success: 'text-green-500',
  warning: 'text-yellow-500',
  danger: 'text-red-500',
  info: 'text-blue-400',
  secondary: 'text-gray-500',
  dark: 'text-gray-800',
  light: 'text-gray-300',
}
```

## 💡 使用示例

### 在按钮中使用
```vue
<template>
  <el-button type="primary">
    <Icon icon="mdi:plus" class="mr-1" />
    添加用户
  </el-button>
  
  <el-button type="danger">
    <Icon icon="mdi:delete" class="mr-1" />
    删除
  </el-button>
</template>
```

### 在菜单中使用
```vue
<template>
  <el-menu>
    <el-menu-item>
      <Icon icon="mdi:home" class="mr-2" />
      <span>首页</span>
    </el-menu-item>
    <el-menu-item>
      <Icon icon="mdi:account-group" class="mr-2" />
      <span>用户管理</span>
    </el-menu-item>
  </el-menu>
</template>
```

### 在表格操作中使用
```vue
<template>
  <el-table-column label="操作">
    <template #default="{ row }">
      <el-button size="small" type="primary" link>
        <Icon icon="mdi:eye" />
      </el-button>
      <el-button size="small" type="warning" link>
        <Icon icon="mdi:pencil" />
      </el-button>
      <el-button size="small" type="danger" link>
        <Icon icon="mdi:delete" />
      </el-button>
    </template>
  </el-table-column>
</template>
```

## 🔍 查找更多图标

1. 访问 [Iconify 官网](https://iconify.design/)
2. 在搜索框中输入关键词
3. 选择合适的图标集（推荐使用 Material Design Icons - `mdi:`）
4. 复制图标名称，格式为 `图标集:图标名`

## 📝 注意事项

1. **图标命名**：使用 `图标集:图标名` 的格式，如 `mdi:home`
2. **性能优化**：Iconify 会自动按需加载图标，无需担心包体积
3. **样式控制**：可以通过 CSS 类或内联样式控制图标的大小、颜色等
4. **响应式**：图标支持响应式设计，可以在不同屏幕尺寸下使用不同样式

## 🛠️ 自定义扩展

如需添加更多常用图标或样式预设，请编辑 `src/utils/iconify.js` 文件：

```javascript
// 添加新的图标映射
export const COMMON_ICONS = {
  // ... 现有图标
  custom_icon: 'mdi:your-icon-name',
}

// 添加新的颜色预设
export const ICON_COLORS = {
  // ... 现有颜色
  custom_color: 'text-purple-600',
}
```

## 🎉 开始使用

现在你可以在项目的任何 Vue 组件中使用 Iconify 图标了！查看 `src/pages/index.vue` 中的示例代码，了解更多使用方法。