<template>
  <div class="product-form">
    <div class="page-header">
      <h1>{{ isEdit ? '编辑商品' : '新增商品' }}</h1>
      <el-button @click="handleBack">
        <el-icon>
          <ArrowLeft />
        </el-icon>
        返回
      </el-button>
    </div>

    <el-card>
      <el-tabs v-model="activeTab">
        <!-- 基本信息 -->
        <el-tab-pane label="基本信息" name="basic">
          <el-form ref="formRef" :model="formData" :rules="formRules" label-width="120px" class="product-form">
            <el-form-item label="商品编码" prop="productCode">
              <el-input v-model="formData.productCode" placeholder="请输入商品编码" />
            </el-form-item>

            <el-form-item label="商品名称" prop="productName">
              <el-input v-model="formData.productName" placeholder="请输入商品名称" />
            </el-form-item>

            <el-form-item label="分类" prop="categoryId">
              <el-select v-model="formData.categoryId" placeholder="请选择分类">
                <el-option v-for="category in categoryList" :key="category.id" :label="category.categoryName"
                  :value="category.id" />
              </el-select>
            </el-form-item>

            <el-form-item label="品牌" prop="brand">
              <el-input v-model="formData.brand" placeholder="请输入品牌" />
            </el-form-item>

            <el-form-item label="主图" prop="mainImage">
              <el-upload class="upload-demo" action="#" :auto-upload="false" :on-change="handleMainImageChange"
                :file-list="mainImageList" list-type="picture">
                <el-button type="primary">
                  <el-icon>
                    <Upload />
                  </el-icon>
                  上传主图
                </el-button>
              </el-upload>
            </el-form-item>

            <el-form-item label="图片列表" prop="images">
              <el-upload class="upload-demo" action="#" :auto-upload="false" :on-change="handleImagesChange"
                :file-list="imagesList" list-type="picture" multiple>
                <el-button type="primary">
                  <el-icon>
                    <Upload />
                  </el-icon>
                  上传图片
                </el-button>
              </el-upload>
            </el-form-item>

            <el-form-item label="商品详情" prop="description">
              <el-input v-model="formData.description" type="textarea" :rows="5" placeholder="请输入商品详情" />
            </el-form-item>

            <el-form-item label="状态" prop="status">
              <el-switch v-model="formData.status" active-value="1" inactive-value="0" />
            </el-form-item>

            <el-form-item label="是否热销" prop="isHot">
              <el-switch v-model="formData.isHot" active-value="1" inactive-value="0" />
            </el-form-item>

            <el-form-item label="是否新品" prop="isNew">
              <el-switch v-model="formData.isNew" active-value="1" inactive-value="0" />
            </el-form-item>

            <el-form-item label="是否推荐" prop="isRecommend">
              <el-switch v-model="formData.isRecommend" active-value="1" inactive-value="0" />
            </el-form-item>

            <el-form-item label="排序" prop="sortOrder">
              <el-input-number v-model="formData.sortOrder" :min="0" :max="999" />
            </el-form-item>
          </el-form>
        </el-tab-pane>

        <!-- SKU管理 -->
        <el-tab-pane label="SKU管理" name="sku">
          <div class="sku-management">
            <el-button type="primary" @click="handleAddSku">
              <el-icon>
                <Plus />
              </el-icon>
              新增SKU
            </el-button>

            <el-table :data="skuList" style="width: 100%; margin-top: 20px">
              <el-table-column prop="id" label="ID" width="80" />
              <el-table-column prop="skuCode" label="SKU编码" width="150" />
              <el-table-column prop="skuName" label="SKU名称" />
              <el-table-column prop="specifications" label="规格" width="200">
                <template #default="scope">
                  <el-tag v-for="(item, key) in scope.row.specifications" :key="key">
                    {{ key }}: {{ item }}
                  </el-tag>
                </template>
              </el-table-column>
              <el-table-column prop="price" label="销售价" width="100" />
              <el-table-column prop="originalPrice" label="原价" width="100" />
              <el-table-column prop="costPrice" label="成本价" width="100" />
              <el-table-column prop="stock" label="库存" width="100" />
              <el-table-column prop="status" label="状态" width="100">
                <template #default="scope">
                  <el-switch v-model="scope.row.status" active-value="1" inactive-value="0" />
                </template>
              </el-table-column>
              <el-table-column label="操作" width="120">
                <template #default="scope">
                  <el-button type="primary" size="small" @click="handleEditSku(scope.row)">
                    <el-icon>
                      <Edit />
                    </el-icon>
                    编辑
                  </el-button>
                  <el-button type="danger" size="small" @click="handleDeleteSku(scope.row.id)">
                    <el-icon>
                      <Delete />
                    </el-icon>
                    删除
                  </el-button>
                </template>
              </el-table-column>
            </el-table>
          </div>
        </el-tab-pane>
      </el-tabs>

      <div class="form-actions">
        <el-button type="primary" @click="handleSubmit" :loading="loading">
          保存
        </el-button>
        <el-button @click="handleBack">
          取消
        </el-button>
      </div>
    </el-card>

    <!-- SKU编辑对话框 -->
    <el-dialog v-model="skuDialogVisible" :title="skuDialogTitle" width="600px">
      <el-form ref="skuFormRef" :model="skuForm" :rules="skuFormRules" label-width="100px">
        <el-form-item label="SKU编码" prop="skuCode">
          <el-input v-model="skuForm.skuCode" placeholder="请输入SKU编码" />
        </el-form-item>
        <el-form-item label="SKU名称" prop="skuName">
          <el-input v-model="skuForm.skuName" placeholder="请输入SKU名称" />
        </el-form-item>
        <el-form-item label="规格属性" prop="specifications">
          <el-input v-model="skuForm.specifications" type="textarea" :rows="3" />
        </el-form-item>
        <el-form-item label="销售价" prop="price">
          <el-input-number v-model.number="skuForm.price" :min="0" :precision="2" />
        </el-form-item>
        <el-form-item label="原价" prop="originalPrice">
          <el-input-number v-model.number="skuForm.originalPrice" :min="0" :precision="2" />
        </el-form-item>
        <el-form-item label="成本价" prop="costPrice">
          <el-input-number v-model.number="skuForm.costPrice" :min="0" :precision="2" />
        </el-form-item>
        <el-form-item label="库存" prop="stock">
          <el-input-number v-model.number="skuForm.stock" :min="0" />
        </el-form-item>
        <el-form-item label="库存预警" prop="stockWarning">
          <el-input-number v-model.number="skuForm.stockWarning" :min="0" />
        </el-form-item>
        <el-form-item label="SKU图片" prop="image">
          <el-upload class="upload-demo" action="#" :auto-upload="false" :on-change="handleSkuImageChange"
            :file-list="skuImageList" list-type="picture">
            <el-button type="primary">
              <el-icon>
                <Upload />
              </el-icon>
              上传图片
            </el-button>
          </el-upload>
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-switch v-model="skuForm.status" active-value="1" inactive-value="0" />
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="skuDialogVisible = false">取消</el-button>
          <el-button type="primary" @click="handleSaveSku">保存</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, computed } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { ElMessage } from 'element-plus';
import {
  ArrowLeft,
  Upload,
  Plus,
  Edit,
  Delete
} from '@element-plus/icons-vue';
import { getProductList, addProduct, updateProduct, getProductDetail } from '../../api/product';
import { getCategoryList } from '../../api/product';
import { getSkuList, addSku, updateSku, deleteSku } from '../../api/product';

const router = useRouter();
const route = useRoute();
const formRef = ref(null);
const skuFormRef = ref(null);
const loading = ref(false);
const activeTab = ref('basic');
const categoryList = ref([]);
const skuList = ref([]);
const mainImageList = ref([]);
const imagesList = ref([]);
const skuDialogVisible = ref(false);
const skuDialogTitle = ref('新增SKU');
const currentSkuIndex = ref(-1);

const formData = reactive({
  id: '',
  productCode: '',
  productName: '',
  categoryId: '',
  brand: '',
  mainImage: '',
  images: [],
  description: '',
  status: 1,
  isHot: 0,
  isNew: 0,
  isRecommend: 0,
  sortOrder: 0
});

const skuForm = reactive({
  id: '',
  productId: '',
  skuCode: '',
  skuName: '',
  specifications: {},
  price: 0,
  originalPrice: 0,
  costPrice: 0,
  stock: 0,
  stockWarning: 10,
  image: '',
  status: 1
});

const formRules = {
  productCode: [
    { required: true, message: '请输入商品编码', trigger: 'blur' }
  ],
  productName: [
    { required: true, message: '请输入商品名称', trigger: 'blur' }
  ],
  categoryId: [
    { required: true, message: '请选择分类', trigger: 'blur' }
  ]
};

const skuFormRules = {
  skuCode: [
    { required: true, message: '请输入SKU编码', trigger: 'blur' }
  ],
  skuName: [
    { required: true, message: '请输入SKU名称', trigger: 'blur' }
  ],
  price: [
    { required: true, message: '请输入销售价', trigger: 'blur' }
  ],
  stock: [
    { required: true, message: '请输入库存', trigger: 'blur' }
  ]
};

const isEdit = computed(() => {
  return route.params.id !== undefined;
});

// 获取分类列表
const loadCategoryList = async () => {
  try {
    const response = await getCategoryList({});
    categoryList.value = response.rows;
  } catch (error) {
    console.error('获取分类列表失败:', error);
  }
};

// 获取商品详情
const loadProductDetail = async (id) => {
  try {
    const response = await getProductDetail({ id });
    Object.assign(formData, response.data);
    if (formData.mainImage) {
      mainImageList.value = [{
        name: '主图',
        url: formData.mainImage
      }];
    }
    if (formData.images && formData.images.length > 0) {
      imagesList.value = formData.images.map((image, index) => ({
        name: `图片${index + 1}`,
        url: image
      }));
    }
  } catch (error) {
    console.error('获取商品详情失败:', error);
  }
};

// 获取SKU列表
const loadSkuList = async (productId) => {
  try {
    const response = await getSkuList({ productId });
    skuList.value = response.rows;
  } catch (error) {
    console.error('获取SKU列表失败:', error);
  }
};

// 处理主图上传
const handleMainImageChange = (file) => {
  formData.mainImage = URL.createObjectURL(file.raw);
  mainImageList.value = [file];
};

// 处理图片列表上传
const handleImagesChange = (file) => {
  if (!formData.images) formData.images = [];
  formData.images.push(URL.createObjectURL(file.raw));
  imagesList.value.push(file);
};

// 处理SKU图片上传
const handleSkuImageChange = (file) => {
  skuForm.image = URL.createObjectURL(file.raw);
  skuImageList.value = [file];
};

// 新增SKU
const handleAddSku = () => {
  skuDialogTitle.value = '新增SKU';
  currentSkuIndex.value = -1;
  Object.assign(skuForm, {
    id: '',
    productId: formData.id,
    skuCode: '',
    skuName: '',
    specifications: {},
    price: 0,
    originalPrice: 0,
    costPrice: 0,
    stock: 0,
    stockWarning: 10,
    image: '',
    status: 1
  });
  skuImageList.value = [];
  skuDialogVisible.value = true;
};

// 编辑SKU
const handleEditSku = (sku) => {
  skuDialogTitle.value = '编辑SKU';
  const index = skuList.value.findIndex(item => item.id === sku.id);
  currentSkuIndex.value = index;
  Object.assign(skuForm, sku);
  if (skuForm.image) {
    skuImageList.value = [{
      name: 'SKU图片',
      url: skuForm.image
    }];
  } else {
    skuImageList.value = [];
  }
  skuDialogVisible.value = true;
};

// 删除SKU
const handleDeleteSku = async (id) => {
  try {
    await deleteSku({ id });
    ElMessage.success('删除SKU成功');
    loadSkuList(formData.id);
  } catch (error) {
    console.error('删除SKU失败:', error);
  }
};

// 保存SKU
const handleSaveSku = async () => {
  if (!skuFormRef.value) return;

  await skuFormRef.value.validate(async (valid) => {
    if (valid) {
      try {
        if (currentSkuIndex.value === -1) {
          // 新增SKU
          const response = await addSku({
            ...skuForm,
            productId: formData.id
          });
          skuList.value.push(response.data);
          ElMessage.success('新增SKU成功');
        } else {
          // 更新SKU
          await updateSku(skuForm);
          skuList.value[currentSkuIndex.value] = { ...skuForm };
          ElMessage.success('更新SKU成功');
        }
        skuDialogVisible.value = false;
      } catch (error) {
        console.error('保存SKU失败:', error);
      }
    }
  });
};

// 提交表单
const handleSubmit = async () => {
  if (!formRef.value) return;

  await formRef.value.validate(async (valid) => {
    if (valid) {
      loading.value = true;
      try {
        let productId;
        if (isEdit.value) {
          // 更新商品
          await updateProduct(formData);
          productId = formData.id;
          ElMessage.success('更新成功');
        } else {
          // 新增商品
          const response = await addProduct(formData);
          productId = response.data.id;
          ElMessage.success('创建成功');
        }

        // 保存SKU
        if (skuList.value.length > 0) {
          for (const sku of skuList.value) {
            if (!sku.id) {
              await addSku({
                ...sku,
                productId
              });
            }
          }
        }

        router.push('/product/list');
      } catch (error) {
        console.error('保存失败:', error);
      } finally {
        loading.value = false;
      }
    }
  });
};

// 返回
const handleBack = () => {
  router.push('/product/list');
};

// 页面加载时
onMounted(async () => {
  await loadCategoryList();

  if (isEdit.value) {
    await loadProductDetail(route.params.id);
    await loadSkuList(route.params.id);
  }
});
</script>

<style scoped>
.product-form {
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

.product-form {
  max-width: 800px;
}

.upload-demo {
  width: 200px;
}

.form-actions {
  margin-top: 30px;
  display: flex;
  justify-content: flex-end;
}

.sku-management {
  min-height: 400px;
}
</style>
