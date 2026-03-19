import request from './request';

// 商品分类相关API

// 获取分类列表
export function getCategoryList(data) {
  return request({
    url: '/categories/list',
    method: 'post',
    data
  });
}

// 获取分类详情
export function getCategoryDetail(data) {
  return request({
    url: '/categories/detail',
    method: 'post',
    data
  });
}

// 新增分类
export function addCategory(data) {
  return request({
    url: '/categories/add',
    method: 'post',
    data
  });
}

// 修改分类
export function updateCategory(data) {
  return request({
    url: '/categories/update',
    method: 'post',
    data
  });
}

// 删除分类
export function deleteCategory(data) {
  return request({
    url: '/categories/delete',
    method: 'post',
    data
  });
}

// 商品相关API

// 获取商品列表
export function getProductList(data) {
  return request({
    url: '/products/list',
    method: 'post',
    data
  });
}

// 获取商品详情
export function getProductDetail(data) {
  return request({
    url: '/products/detail',
    method: 'post',
    data
  });
}

// 新增商品
export function addProduct(data) {
  return request({
    url: '/products/add',
    method: 'post',
    data
  });
}

// 修改商品
export function updateProduct(data) {
  return request({
    url: '/products/update',
    method: 'post',
    data
  });
}

// 删除商品
export function deleteProduct(data) {
  return request({
    url: '/products/delete',
    method: 'post',
    data
  });
}

// SKU相关API

// 获取SKU列表
export function getSkuList(data) {
  return request({
    url: '/product-skus/list',
    method: 'post',
    data
  });
}

// 新增SKU
export function addSku(data) {
  return request({
    url: '/product-skus/add',
    method: 'post',
    data
  });
}

// 修改SKU
export function updateSku(data) {
  return request({
    url: '/product-skus/update',
    method: 'post',
    data
  });
}

// 删除SKU
export function deleteSku(data) {
  return request({
    url: '/product-skus/delete',
    method: 'post',
    data
  });
}