<template>
  <div class = "app-layout">
    <header>
      <nav>
        <router-link to = "/">ホーム</router-link>
        <router-link to = "/employees">社員一覧</router-link>
      </nav>
    </header>
    <main>
      <router-view />
    </main>
  </div>
</template>

<style>
header {
  padding: 20px;
  background-color: #f4f4f4;
}
main {
  padding: 20px;
}
</style>