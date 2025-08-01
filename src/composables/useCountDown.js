import { computed, onUnmounted, ref } from "vue"
import dayjs from "dayjs"
//封装倒计时逻辑函数
export const useCountDown = () => {
  //响应式的数据
  let timer = null
  const time = ref()
  const formatTime = computed(() => dayjs.unix(time.value).format('mm分ss秒'))
  //开启倒计时函数
  const start = (currentTime) => {
    //开始倒计时的逻辑
    time.value = currentTime
    timer = setInterval(() => {
      time.value--
    }, 1000)
  }

  //组件销毁时清除定时器
  onUnmounted(() => {
    timer && clearInterval(timer)
  })

  return {
    formatTime,
    start
  }
}
