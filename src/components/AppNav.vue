<template>
  <nav class="app-nav">
    <router-link to="/" class="nav-item" exact-active-class="active">
      <span class="nav-icon">📊</span>
      <span class="nav-label">首页</span>
    </router-link>
    <router-link to="/transactions" class="nav-item" active-class="active">
      <span class="nav-icon">💳</span>
      <span class="nav-label">账单</span>
    </router-link>
    <router-link to="/categories" class="nav-item" active-class="active">
      <span class="nav-icon">📂</span>
      <span class="nav-label">分类</span>
    </router-link>
  </nav>
</template>

<script setup>
</script>

<style scoped>
.app-nav {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  display: flex;
  justify-content: space-around;
  align-items: center;
  background: #fff;
  border-top: 1px solid #eee;
  padding: 8px 0 env(safe-area-inset-bottom);
  z-index: 100;
}

.nav-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-decoration: none;
  color: #999;
  font-size: 12px;
  padding: 4px 16px;
  transition: color 0.2s;
}

.nav-item.active {
  color: var(--primary, #4f46e5);
}

.nav-icon {
  font-size: 22px;
  margin-bottom: 2px;
}

.nav-label {
  font-size: 11px;
}
</style>
