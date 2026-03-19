import request from './request';

// 登录
export function login(data) {
  return request({
    url: '/login',
    method: 'post',
    data
  });
}

// 获取用户信息
export function getUserInfo() {
  return request({
    url: '/user/info',
    method: 'post'
  });
}