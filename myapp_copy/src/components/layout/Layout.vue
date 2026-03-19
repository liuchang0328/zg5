<template>
  <div class="layout-container">
    <!-- 侧边栏 -->
    <div class="layout-sidebar">
      <div class="logo">
        <h2>电商ERP系统</h2>
      </div>
      <div class="menu-container">

        <!-- 首页 -->
        <div class="menu-item">
          <div class="menu-title" @click="navigateTo('/sy')">
            <span>首页</span>
          </div>
        </div>

        <!-- 商品管理 -->
        <div class="menu-item">
          <div class="menu-title" @click="toggleMenu('product')">
            <span>商品管理</span>
            <span class="menu-arrow">{{ menuOpen.product ? '▼' : '▶' }}</span>
          </div>
          <div class="sub-menu" v-if="menuOpen.product">
            <div class="sub-menu-item" @click="navigateTo('/product/category')">切换查看</div>
            <div class="sub-menu-item" @click="navigateTo('/product/form')">添加商品</div>
            <div class="sub-menu-item" @click="navigateTo('/product/list')">商品库存</div>
            <div class="sub-menu-item" @click="navigateTo('/product/flgl')">分类管理</div>
          </div>
        </div>

        <!-- 订单管理 -->
        <div class="menu-item">
          <div class="menu-title" @click="toggleMenu('order')">
            <span>订单管理</span>
            <span class="menu-arrow">{{ menuOpen.order ? '▼' : '▶' }}</span>
          </div>
          <div class="sub-menu" v-if="menuOpen.order">
            <div class="sub-menu-item" @click="navigateTo('/order/ddxq')">订单详情</div>
            <div class="sub-menu-item" @click="navigateTo('/order/ywc')">已完成</div>
            <div class="sub-menu-item" @click="navigateTo('/order/after-sale')">订单详情-物流信息</div>
            <div class="sub-menu-item" @click="navigateTo('/order/dcl')">待处理</div>
            <div class="sub-menu-item" @click="navigateTo('/order/plfh')">批量发货</div>
            <div class="sub-menu-item" @click="navigateTo('/order/ygb')">已关闭</div>
            <div class="sub-menu-item" @click="navigateTo('/order/qxds')">取消待审</div>
          </div>
        </div>

        <!-- 财务管理 -->
        <div class="menu-item">
          <div class="menu-title" @click="toggleMenu('finance')">
            <span>财务管理</span>
            <span class="menu-arrow">{{ menuOpen.finance ? '▼' : '▶' }}</span>
          </div>
          <div class="sub-menu" v-if="menuOpen.finance">
            <div class="sub-menu-item" @click="navigateTo('/finance/record')">收支记录</div>
          </div>
        </div>

        <!-- 数据分析 -->
        <div class="menu-item">
          <div class="menu-title" @click="toggleMenu('data')">
            <span>数据分析</span>
            <span class="menu-arrow">{{ menuOpen.data ? '▼' : '▶' }}</span>
          </div>
          <div class="sub-menu" v-if="menuOpen.data">
            <div class="sub-menu-item" @click="navigateTo('/data/dashboard')">数据看板</div>
          </div>
        </div>

        <!-- 系统管理 -->
        <div class="menu-item">
          <div class="menu-title" @click="toggleMenu('system')">
            <span>系统管理</span>
            <span class="menu-arrow">{{ menuOpen.system ? '▼' : '▶' }}</span>
          </div>
          <div class="sub-menu" v-if="menuOpen.system">
            <div class="sub-menu-item" @click="navigateTo('/system/config')">系统配置</div>
            <div class="sub-menu-item" @click="navigateTo('/system/dictionary')">数据字典</div>
          </div>
        </div>
      </div>
    </div>

    <!-- 主内容区 -->
    <div class="layout-main">
      <!-- 顶部导航 -->
      <div class="layout-header">
        <div class="header-left">
          <button class="collapse-btn" @click="isCollapse = !isCollapse">
            {{ isCollapse ? '展开' : '收起' }}
          </button>
        </div>
        <div class="header-right">
          <div class="user-info" @click="showUserMenu = !showUserMenu">
            <span class="user-name">{{ userName }}</span>
            <span class="user-arrow">{{ showUserMenu ? '▼' : '▶' }}</span>
          </div>
          <div class="user-menu" v-if="showUserMenu">
            <div class="user-menu-item" @click="handleLogout">退出登录</div>
          </div>
        </div>
      </div>

      <!-- 内容区域 -->
      <div class="layout-content">
        <router-view :key="$route.fullPath" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRouter, useRoute } from 'vue-router';

const router = useRouter();
const route = useRoute();
const isCollapse = ref(false);
const showUserMenu = ref(false);
const userAvatar = ref('');
const userName = ref('管理员');

// 菜单展开状态
const menuOpen = ref({
  product: true,
  order: false,
  finance: false,
  data: false,
  system: false
});

// 切换菜单展开状态
const toggleMenu = (menu) => {
  menuOpen.value[menu] = !menuOpen.value[menu];
};

// 导航到指定路径
const navigateTo = (path) => {
  router.push(path);
};

// 退出登录
const handleLogout = () => {
  localStorage.removeItem('token');
  router.push('/login');
};

// 点击其他地方关闭用户菜单
onMounted(() => {
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.user-info')) {
      showUserMenu.value = false;
    }
  });
});
</script>

<style scoped>
.layout-container {
  display: flex;
  height: 100vh;
  overflow: hidden;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

.layout-sidebar {
  width: 200px;
  background-color: #001529;
  height: 100%;
  overflow-y: auto;
  transition: width 0.3s;
}

.layout-sidebar.collapsed {
  width: 60px;
}

.logo {
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 16px;
  font-weight: bold;
  border-bottom: 1px solid #002140;
}

.menu-container {
  padding: 10px 0;
}

.menu-item {
  margin-bottom: 5px;
}

.menu-title {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 20px;
  color: #fff;
  cursor: pointer;
  transition: background-color 0.3s;
}

.menu-title:hover {
  background-color: rgba(255, 255, 255, 0.1);
}

.menu-arrow {
  font-size: 10px;
  transition: transform 0.3s;
}

.sub-menu {
  background-color: rgba(255, 255, 255, 0.05);
  padding-left: 20px;
}

.sub-menu-item {
  display: block;
  padding: 10px 20px;
  color: #ccc;
  text-decoration: none;
  cursor: pointer;
  transition: all 0.3s;
}

.sub-menu-item:hover {
  color: #fff;
  background-color: rgba(255, 255, 255, 0.1);
  padding-left: 25px;
}

.layout-main {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.layout-header {
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;
  background-color: #fff;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  z-index: 10;
}

.collapse-btn {
  background: none;
  border: none;
  color: #606266;
  cursor: pointer;
  padding: 5px 10px;
  border-radius: 4px;
  transition: background-color 0.3s;
}

.collapse-btn:hover {
  background-color: #f0f0f0;
}

.user-info {
  display: flex;
  align-items: center;
  cursor: pointer;
  padding: 5px 10px;
  border-radius: 4px;
  transition: background-color 0.3s;
  position: relative;
}

.user-info:hover {
  background-color: #f0f0f0;
}

.user-name {
  margin-right: 10px;
  color: #303133;
}

.user-arrow {
  font-size: 10px;
  transition: transform 0.3s;
}

.user-menu {
  position: absolute;
  top: 100%;
  right: 0;
  background-color: #fff;
  border: 1px solid #dcdfe6;
  border-radius: 4px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
  min-width: 120px;
  margin-top: 5px;
  z-index: 100;
}

.user-menu-item {
  padding: 10px 15px;
  color: #606266;
  cursor: pointer;
  transition: background-color 0.3s;
}

.user-menu-item:hover {
  background-color: #f5f7fa;
  color: #409eff;
}

.layout-content {
  flex: 1;
  padding: 20px;
  overflow-y: auto;
  background-color: #f5f7fa;
}
</style>