<script setup lang = "ts">
import type { User } from '../types';
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
const user = ref<User>()
const isLoading = ref(true)
const route = useRoute();
console.log(route.params.id);
const fetchDetails = async () => {
  try {
    const url = await fetch(`https://jsonplaceholder.typicode.com/users/${route.params.id}`);
    const data = await url.json();
    user.value = data
  } catch (error) {
    console.error('社員詳細を読み込めませんでした: ', error)
  } finally {
    isLoading.value = false
  }
}
onMounted(() => {
  fetchDetails();
});
</script>

<template>
  <p v-if = "isLoading">社員詳細を読み込み中です</p>
  <div v-else-if = "user">
    <h1>{{ user.name }}</h1>
    <ul>
      <li>email: {{ user.email }}</li>
      <li>tel: {{ user.phone }}</li>
      <li>company: {{ user.company.name }}</li>
    </ul>
  </div>
</template>