// 4.这个文件就是存有关counter相关的数据。（类似vuex的模块化）
import { defineStore } from "pinia";

export const useCounterStore = defineStore('counter', {
  state: () => ({
    count: 0
  }),
  getters: {
    
  },
  actions: {
    
   
  },
  persist: true,
})
export default useCounterStore   // 导出 useCounterStore 函数
