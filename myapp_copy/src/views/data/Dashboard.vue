<template>
  <div class="dashboard">
    <Loading :loading="loading" text="加载中..." />

    <div class="page-header">
      <h1>数据看板</h1>
    </div>

    <!-- 统计卡片 -->
    <div class="stats-cards">
      <div class="stat-card">
        <div class="stat-icon sales-icon">
          <span>¥</span>
        </div>
        <div class="stat-info">
          <div class="stat-value">¥{{ statsData.totalSales }}</div>
          <div class="stat-label">总销售额</div>
        </div>
      </div>

      <div class="stat-card">
        <div class="stat-icon orders-icon">
          <span>#</span>
        </div>
        <div class="stat-info">
          <div class="stat-value">{{ statsData.totalOrders }}</div>
          <div class="stat-label">总订单数</div>
        </div>
      </div>

      <div class="stat-card">
        <div class="stat-icon products-icon">
          <span>P</span>
        </div>
        <div class="stat-info">
          <div class="stat-value">{{ statsData.totalProducts }}</div>
          <div class="stat-label">商品数量</div>
        </div>
      </div>

      <div class="stat-card">
        <div class="stat-icon users-icon">
          <span>U</span>
        </div>
        <div class="stat-info">
          <div class="stat-value">{{ statsData.totalUsers }}</div>
          <div class="stat-label">用户数量</div>
        </div>
      </div>
    </div>

    <!-- 图表区域 -->
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue';
import Loading from '../../components/common/Loading.vue';

const loading = ref(false);

const statsData = reactive({
  totalSales: 0,
  totalOrders: 0,
  totalProducts: 0,
  totalUsers: 0
});

onMounted(() => {
  loading.value = true;
  setTimeout(() => {
    statsData.totalSales = 125680;
    statsData.totalOrders = 1568;
    statsData.totalProducts = 458;
    statsData.totalUsers = 236;
    loading.value = false;
  }, 500);
});
</script>

<style scoped>
.dashboard {
  height: 100%;
}

.page-header {
  margin-bottom: 20px;
}

.page-header h1 {
  font-size: 20px;
  font-weight: 600;
  color: #303133;
  margin: 0;
}

.stats-cards {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  margin-bottom: 20px;
}

.stat-card {
  background: #fff;
  border-radius: 8px;
  padding: 20px;
  display: flex;
  align-items: center;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
}

.stat-icon {
  width: 60px;
  height: 60px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 20px;
  font-size: 24px;
  font-weight: bold;
  color: #fff;
}

.sales-icon {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.orders-icon {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
}

.products-icon {
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
}

.users-icon {
  background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);
}

.stat-info {
  flex: 1;
}

.stat-value {
  font-size: 28px;
  font-weight: 600;
  color: #303133;
  margin-bottom: 5px;
}

.stat-label {
  font-size: 14px;
  color: #909399;
}
</style>
