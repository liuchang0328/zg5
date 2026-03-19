import request from './request';

// 财务相关API

// 获取收支记录列表
export function getFinancialRecordList(data) {
  return request({
    url: '/financial-records/list',
    method: 'post',
    data
  });
}

// 新增收支记录
export function addFinancialRecord(data) {
  return request({
    url: '/financial-records/add',
    method: 'post',
    data
  });
}

// 系统配置相关API

// 获取系统配置列表
export function getSystemConfigList() {
  return request({
    url: '/system-configs/list',
    method: 'post'
  });
}

// 保存系统配置
export function saveSystemConfig(data) {
  return request({
    url: '/system-configs/save',
    method: 'post',
    data
  });
}

// 数据字典相关API

// 获取数据字典列表
export function getDictionaryList(data) {
  return request({
    url: '/dictionaries/list',
    method: 'post',
    data
  });
}

// 新增数据字典
export function addDictionary(data) {
  return request({
    url: '/dictionaries/add',
    method: 'post',
    data
  });
}

// 修改数据字典
export function updateDictionary(data) {
  return request({
    url: '/dictionaries/update',
    method: 'post',
    data
  });
}

// 删除数据字典
export function deleteDictionary(data) {
  return request({
    url: '/dictionaries/delete',
    method: 'post',
    data
  });
}