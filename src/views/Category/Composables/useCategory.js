import { getCatedoryAPI } from '@/apis/category';
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { onBeforeRouteUpdate } from 'vue-router';

export function useCategory() {
  const categoryData = ref({})
  const route = useRoute()
  const getCategory = async (id = route.params.id) => {
    const res = await getCatedoryAPI(id)
    categoryData.value = res.result
  }

  onMounted(() => getCategory())
  onBeforeRouteUpdate((to) => {
    getCategory(to.params.id)
  })

  return {
    categoryData
  }
}
