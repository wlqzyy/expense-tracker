<template>
  <div class="categories-page">
    <header class="page-header">
      <h1>📂 分类管理</h1>
    </header>

    <!-- 支出分类 -->
    <div class="section">
      <h3 class="section-title">💸 支出分类</h3>
      <div class="category-list">
        <div
          v-for="cat in expenseCategories"
          :key="cat.id"
          class="cat-item"
        >
          <span class="cat-icon">{{ cat.icon }}</span>
          <span class="cat-name">{{ cat.name }}</span>
          <button
            v-if="!cat.isPreset"
            class="btn-icon"
            @click="startEdit(cat)"
          >✏️</button>
          <button
            v-if="!cat.isPreset"
            class="btn-icon"
            @click="handleDelete(cat)"
          >🗑️</button>
          <span v-else class="preset-badge">预设</span>
        </div>
      </div>
    </div>

    <!-- 收入分类 -->
    <div class="section">
      <h3 class="section-title">💰 收入分类</h3>
      <div class="category-list">
        <div
          v-for="cat in incomeCategories"
          :key="cat.id"
          class="cat-item"
        >
          <span class="cat-icon">{{ cat.icon }}</span>
          <span class="cat-name">{{ cat.name }}</span>
          <button
            v-if="!cat.isPreset"
            class="btn-icon"
            @click="startEdit(cat)"
          >✏️</button>
          <button
            v-if="!cat.isPreset"
            class="btn-icon"
            @click="handleDelete(cat)"
          >🗑️</button>
          <span v-else class="preset-badge">预设</span>
        </div>
      </div>
    </div>

    <!-- 添加自定义分类 -->
    <div class="add-section">
      <h3>{{ editingCat ? '编辑分类' : '添加自定义分类' }}</h3>
      <div class="add-form">
        <input
          v-model="newCatName"
          type="text"
          placeholder="分类名称"
          class="form-input"
          maxlength="10"
        />
        <input
          v-model="newCatIcon"
          type="text"
          placeholder="图标 (emoji)"
          class="form-input icon-input"
          maxlength="2"
        />
        <select v-model="newCatType" class="form-select">
          <option value="expense">支出</option>
          <option value="income">收入</option>
        </select>
        <button class="btn-add" @click="handleAdd">
          {{ editingCat ? '保存' : '添加' }}
        </button>
        <button v-if="editingCat" class="btn-cancel" @click="cancelEdit">
          取消
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useCategoryStore } from '../stores/category'

const categoryStore = useCategoryStore()

const expenseCategories = computed(() => categoryStore.expenseCategories)
const incomeCategories = computed(() => categoryStore.incomeCategories)

const newCatName = ref('')
const newCatIcon = ref('')
const newCatType = ref('expense')
const editingCat = ref(null)

function startEdit(cat) {
  editingCat.value = cat
  newCatName.value = cat.name
  newCatIcon.value = cat.icon
  newCatType.value = cat.type
}

function cancelEdit() {
  editingCat.value = null
  newCatName.value = ''
  newCatIcon.value = ''
  newCatType.value = 'expense'
}

function handleAdd() {
  const name = newCatName.value.trim()
  if (!name) return

  if (editingCat.value) {
    categoryStore.updateCategory(editingCat.value.id, {
      name,
      icon: newCatIcon.value.trim() || '📌',
      type: newCatType.value,
    })
  } else {
    categoryStore.addCategory(name, newCatIcon.value.trim() || '📌', newCatType.value)
  }
  cancelEdit()
}

function handleDelete(cat) {
  if (confirm(`确定删除分类「${cat.name}」吗？`)) {
    categoryStore.deleteCategory(cat.id)
  }
}
</script>

<style scoped>
.categories-page {
  padding-bottom: 80px;
}

.page-header {
  margin-bottom: 20px;
}

.page-header h1 {
  font-size: 24px;
  font-weight: 700;
}

.section {
  margin-bottom: 24px;
}

.section-title {
  font-size: 15px;
  font-weight: 600;
  color: #666;
  margin-bottom: 12px;
}

.category-list {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.cat-item {
  display: flex;
  align-items: center;
  gap: 6px;
  background: #fff;
  padding: 10px 14px;
  border-radius: 10px;
  box-shadow: 0 1px 2px rgba(0,0,0,0.05);
}

.cat-icon {
  font-size: 20px;
}

.cat-name {
  font-size: 14px;
  color: #333;
}

.btn-icon {
  background: none;
  border: none;
  cursor: pointer;
  font-size: 14px;
  padding: 2px;
}

.preset-badge {
  font-size: 10px;
  color: #bbb;
  background: #f3f4f6;
  padding: 2px 6px;
  border-radius: 4px;
}

.add-section {
  background: #fff;
  border-radius: 12px;
  padding: 16px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.08);
}

.add-section h3 {
  font-size: 15px;
  font-weight: 600;
  margin-bottom: 12px;
}

.add-form {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.form-input {
  padding: 8px 12px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  font-size: 14px;
  outline: none;
  flex: 1;
  min-width: 100px;
}

.form-input:focus {
  border-color: var(--primary, #4f46e5);
}

.icon-input {
  flex: 0 0 70px;
  min-width: 50px;
}

.form-select {
  padding: 8px 12px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  font-size: 14px;
  background: #fff;
  outline: none;
}

.btn-add {
  padding: 8px 18px;
  background: var(--primary, #4f46e5);
  color: #fff;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  cursor: pointer;
}

.btn-cancel {
  padding: 8px 18px;
  background: #f3f4f6;
  color: #666;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  cursor: pointer;
}
</style>
