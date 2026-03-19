<template>
  <div class="login-container">
    <div class="login-form-wrapper">
      <div class="login-header">
        <h2>电商ERP系统</h2>
        <p>请登录您的账号</p>
      </div>
      <div class="login-form">
        <div class="form-item">
          <label>用户名</label>
          <input 
            v-model="username" 
            type="text" 
            placeholder="请输入用户名"
            class="form-input"
          />
        </div>
        <div class="form-item">
          <label>密码</label>
          <input 
            v-model="password" 
            type="password" 
            placeholder="请输入密码"
            class="form-input"
          />
        </div>
        <div class="form-item checkbox-item">
          <input 
            v-model="remember" 
            type="checkbox" 
            id="remember"
          />
          <label for="remember">记住密码</label>
        </div>
        <div class="form-item">
          <button 
            @click="handleLogin" 
            :disabled="loading"
            class="login-btn"
          >
            {{ loading ? '登录中...' : '登录' }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { login } from '../../api/auth';

const router = useRouter();
const loading = ref(false);
const username = ref('');
const password = ref('');
const remember = ref(false);

const handleLogin = async () => {
  if (!username.value || !password.value) {
    alert('请输入用户名和密码');
    return;
  }
  
  loading.value = true;
  try {
    const response = await login({ username: username.value, password: password.value });
    if (response.code === 200) {
      // 存储token
      localStorage.setItem('token', response.token);
      
      // 记住密码
      if (remember.value) {
        localStorage.setItem('username', username.value);
        localStorage.setItem('password', password.value);
      } else {
        localStorage.removeItem('username');
        localStorage.removeItem('password');
      }
      
      alert('登录成功');
      router.push('/');
    } else {
      alert('登录失败: ' + response.msg);
    }
  } catch (error) {
    console.error('登录失败:', error);
    alert('登录失败，请稍后重试');
  } finally {
    loading.value = false;
  }
};

// 初始化表单
const initForm = () => {
  const savedUsername = localStorage.getItem('username');
  const savedPassword = localStorage.getItem('password');
  if (savedUsername && savedPassword) {
    username.value = savedUsername;
    password.value = savedPassword;
    remember.value = true;
  }
};

// 页面加载时初始化
onMounted(() => {
  initForm();
});
</script>

<style scoped>
.login-container {
  width: 100vw;
  height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

.login-form-wrapper {
  width: 400px;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  padding: 30px;
}

.login-header {
  text-align: center;
  margin-bottom: 30px;
}

.login-header h2 {
  color: #303133;
  margin-bottom: 10px;
  font-size: 24px;
  font-weight: 600;
}

.login-header p {
  color: #606266;
  font-size: 14px;
  margin: 0;
}

.login-form {
  width: 100%;
}

.form-item {
  margin-bottom: 20px;
}

.form-item label {
  display: block;
  margin-bottom: 8px;
  color: #303133;
  font-size: 14px;
  font-weight: 500;
}

.form-input {
  width: 100%;
  height: 40px;
  padding: 0 15px;
  border: 1px solid #dcdfe6;
  border-radius: 4px;
  font-size: 14px;
  transition: border-color 0.2s;
}

.form-input:focus {
  outline: none;
  border-color: #409eff;
  box-shadow: 0 0 0 2px rgba(64, 158, 255, 0.2);
}

.checkbox-item {
  display: flex;
  align-items: center;
}

.checkbox-item input {
  margin-right: 8px;
}

.checkbox-item label {
  margin: 0;
  cursor: pointer;
}

.login-btn {
  width: 100%;
  height: 40px;
  background: #409eff;
  color: #fff;
  border: none;
  border-radius: 4px;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.2s;
}

.login-btn:hover {
  background: #66b1ff;
}

.login-btn:disabled {
  background: #c6e2ff;
  cursor: not-allowed;
}
</style>