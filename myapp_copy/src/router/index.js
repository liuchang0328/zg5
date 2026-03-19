import { createRouter, createWebHistory } from 'vue-router';

// 布局组件
const Layout = () => import('../components/layout/Layout.vue');

// 认证模块
const Login = () => import('../views/auth/Login.vue');

// 商品模块

const Qhck = () => import('../views/product/qhck.vue');
const Spkc = () => import('../views/product/spkc.vue');
const ProductForm = () => import('../views/product/ProductForm.vue');
const Flgl = () => import('../views/product/flgl.vue');
// 订单模块
const ddxq = () => import('../views/order/ddxq.vue');// 订单详情
const ywc = () => import('../views/order/ywc.vue');// 已完成订单
const dcl = () => import('../views/order/dcl.vue');// 待处理订单
const plfh = () => import('../views/order/plfh.vue');//批量发货
const ygb = () => import('../views/order/ygb.vue');//已关闭
const qxds = () => import('../views/order/qxds.vue');//取消待审
const ddxq_wlxx = () => import('../views/order/ddxq-wlxx.vue');// 订单详情-物流信息



// 财务模块
const txjl = () => import('../views/finance/txjl.vue');

// 数据分析模块
const Dashboard = () => import('../views/data/Dashboard.vue');

// 系统模块
const SystemConfig = () => import('../views/system/SystemConfig.vue');
const DictionaryList = () => import('../views/system/DictionaryList.vue');

// 首页模块
const Sy = () => import('../views/sy/sy.vue');

const routes = [
  {
    path: '/login',
    name: 'Login',
    component: Login,
    meta: { title: '登录' }
  },
  {
    path: '/',
    component: Layout,
    meta: { title: '首页' },
    redirect: '/sy',
    children: [
      // 首页
      {
        path: 'sy',
        name: 'Sy',
        component: Sy,
        meta: { title: '首页' }
      },
      // 商品管理
      {
        path: 'product/category',
        name: 'Qhck',
        component: Qhck,
        meta: { title: '切换查看' }
      },
      {
        path: 'product/list',
        name: 'Spkc',
        component: Spkc,
        meta: { title: '商品库存' }
      },
      {
        path: 'product/form',
        name: 'ProductForm',
        component: ProductForm,
        meta: { title: '添加商品' }
      },
      {
        path: 'product/flgl',
        name: 'Flgl',
        component: Flgl,
        meta: { title: '分类管理' }
      },
      // 订单管理
      {
        path: 'order/ddxq',
        name: 'ddxq',
        component: ddxq,
        meta: { title: '订单详情' }
      },
      {
        path: 'order/ywc',
        name: 'ywc',
        component: ywc,
        meta: { title: '已完成订单' }
      },
      {
        path: 'order/after-sale',
        name: 'ddxxlxx',
        component: ddxq_wlxx,
        meta: { title: '物流信息' }
      },
      {
        path: 'order/dcl',
        name: 'dcl',
        component: dcl,
        meta: { title: '待处理订单' }
      },
      {
        path: 'order/plfh',
        name: 'plfh',
        component: plfh,
        meta: { title: '批量发货' }
      },
      {
        path: 'order/ygb',
        name: 'ygb',
        component: ygb,
        meta: { title: '已关闭' }
      },
      {
        path: 'order/qxds',
        name: 'qxds',
        component: qxds,
        meta: { title: '取消待审' }
      },
      // 财务管理
      {
        path: 'finance/record',
        name: 'txjl',
        component: txjl,
        meta: { title: '收支记录' }
      },
      // 数据分析
      {
        path: 'data/dashboard',
        name: 'Dashboard',
        component: Dashboard,
        meta: { title: '数据看板' }
      },
      // 系统管理
      {
        path: 'system/config',
        name: 'SystemConfig',
        component: SystemConfig,
        meta: { title: '系统配置' }
      },
      {
        path: 'system/dictionary',
        name: 'DictionaryList',
        component: DictionaryList,
        meta: { title: '数据字典' }
      }
    ]
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

// 路由守卫
router.beforeEach((to, from, next) => {
  // 设置页面标题
  document.title = to.meta.title ? `${to.meta.title} - 电商ERP系统` : '电商ERP系统';

  // 登录验证
  const token = localStorage.getItem('token');
  if (to.path !== '/login' && !token) {
    next('/login');
  } else {
    next();
  }
});

export default router;