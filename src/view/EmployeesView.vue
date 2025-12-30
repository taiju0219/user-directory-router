<script setup lang = "ts">
import { onMounted, ref } from 'vue';
import type { User } from '../types';
const users = ref<User[]>([]);
const isLoading = ref(true);
const fetchUsers = async () => {
  try {
    const url = await fetch('https://jsonplaceholder.typicode.com/users');
    const data = await url.json();
    users.value = data;
  } catch (error) {
    console.error('社員一覧を読み込めませんでした: ', error)
  } finally {
    isLoading.value = false;
  }
}
onMounted(() => {
  fetchUsers();
});
</script>

<template>
  <h1>社員一覧</h1>
  <p v-if= "isLoading">社員一覧を読み込み中です</p>
  <nav v-for="user in users" :key = "user.id">
    <router-link :to = "`/employees/${user.id}`">{{ user.name }}</router-link>
  </nav>
</template>