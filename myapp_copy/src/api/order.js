import request from './request';

// 订单相关API

// 获取订单列表
export function getOrderList(data) {
  return request({
    url: '/orders/list',
    method: 'post',
    data
  });
}

// 获取订单详情
export function getOrderDetail(data) {
  return request({
    url: '/orders/detail',
    method: 'post',
    data
  });
}

// 新增订单
export function addOrder(data) {
  return request({
    url: '/orders/add',
    method: 'post',
    data
  });
}

// 订单发货
export function shipOrder(data) {
  return request({
    url: '/orders/ship',
    method: 'post',
    data
  });
}

// 订单收货
export function receiveOrder(data) {
  return request({
    url: '/orders/receive',
    method: 'post',
    data
  });
}

// 取消订单
export function cancelOrder(data) {
  return request({
    url: '/orders/cancel',
    method: 'post',
    data
  });
}

// 售后相关API

// 获取售后列表
export function getAfterSaleList(data) {
  return request({
    url: '/after-sales/list',
    method: 'post',
    data
  });
}

// 新增售后
export function addAfterSale(data) {
  return request({
    url: '/after-sales/add',
    method: 'post',
    data
  });
}

// 审核售后
export function auditAfterSale(data) {
  return request({
    url: '/after-sales/audit',
    method: 'post',
    data
  });
}