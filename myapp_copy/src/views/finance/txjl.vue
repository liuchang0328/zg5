<template>
  <div class="financial-record-list">
    <div class="page-header">
      <h1>收支记录</h1>
      <el-button type="primary" @click="handleAdd">
        <el-icon><Plus /></el-icon>
        新增记录
      </el-button>
    </div>

    <el-card>
      <div class="search-bar">
        <el-form :inline="true" :model="searchForm" class="search-form">
          <el-form-item label="类型">
            <el-select v-model="searchForm.type" placeholder="请选择类型">
              <el-option label="全部" value="" />
              <el-option label="收入" value="1" />
              <el-option label="支出" value="2" />
            </el-select>
          </el-form-item>
          <el-form-item label="开始日期">
            <el-date-picker
              v-model="searchForm.startDate"
              type="date"
              placeholder="选择开始日期"
              value-format="YYYY-MM-DD"
            />
          </el-form-item>
          <el-form-item label="结束日期">
            <el-date-picker
              v-model="searchForm.endDate"
              type="date"
              placeholder="选择结束日期"
              value-format="YYYY-MM-DD"
            />
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="handleSearch">
              <el-icon><Search /></el-icon>
              搜索
            </el-button>
            <el-button @click="resetForm">
              <el-icon><Refresh /></el-icon>
              重置
            </el-button>
          </el-form-item>
        </el-form>
      </div>

      <el-table :data="recordList" style="width: 100%">
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="recordNo" label="记录编号" width="180" />
        <el-table-column prop="type" label="类型" width="100">
          <template #default="scope">
            <el-tag v-if="scope.row.type === 1" type="success">收入</el-tag>
            <el-tag v-else-if="scope.row.type === 2" type="danger">支出</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="category" label="收支类别" />
        <el-table-column prop="amount" label="金额" width="120">
          <template #default="scope">
            <span :style="{ color: scope.row.type === 1 ? '#67c23a' : '#f56c6c' }">
              {{ scope.row.type === 1 ? '+' : '-' }}¥{{ scope.row.amount }}
            </span>
          </template>
        </el-table-column>
        <el-table-column prop="relatedOrderNo" label="关联订单" width="150" />
        <el-table-column prop="remark" label="备注" />
        <el-table-column prop="created_at" label="创建时间" width="180" />
      </el-table>

      <div class="pagination">
        <el-pagination
          v-model:current-page="pagination.current"
          v-model:page-size="pagination.pageSize"
          :page-sizes="[10, 20, 50, 100]"
          layout="total, sizes, prev, pager, next, jumper"
          :total="pagination.total"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
        />
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue';
import { ElMessage } from 'element-plus';
import {
  Plus,
  Search,
  Refresh
} from '@element-plus/icons-vue';
import { getFinancialRecordList, addFinancialRecord } from '../../api/system';

const recordList = ref([]);
const searchForm = reactive({
  type: '',
  startDate: '',
  endDate: ''
});
const pagination = reactive({
  current: 1,
  pageSize: 10,
  total: 0
});

const loadRecordList = async () => {
  try {
    const response = await getFinancialRecordList({
      ...searchForm,
      page: pagination.current,
      pageSize: pagination.pageSize
    });
    recordList.value = response.rows;
    pagination.total = response.total;
  } catch (error) {
    console.error('获取收支记录失败:', error);
  }
};

const handleSearch = () => {
  pagination.current = 1;
  loadRecordList();
};

const resetForm = () => {
  searchForm.type = '';
  searchForm.startDate = '';
  searchForm.endDate = '';
  pagination.current = 1;
  loadRecordList();
};

const handleSizeChange = (size) => {
  pagination.pageSize = size;
  loadRecordList();
};

const handleCurrentChange = (current) => {
  pagination.current = current;
  loadRecordList();
};

const handleAdd = () => {
  ElMessage.info('新增收支记录功能开发中');
};

onMounted(() => {
  loadRecordList();
});
</script>

<style scoped>
.financial-record-list {
  height: 100%;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.page-header h1 {
  font-size: 20px;
  font-weight: 600;
  color: #303133;
  margin: 0;
}

.search-bar {
  margin-bottom: 20px;
}

.search-form {
  display: flex;
  align-items: center;
}

.pagination {
  margin-top: 20px;
  display: flex;
  justify-content: flex-end;
}
</style>
