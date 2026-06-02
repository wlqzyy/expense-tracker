<template>
  <div class="tx-list">
    <div v-if="transactions.length === 0" class="empty">暂无交易记录</div>
    <div
      v-for="tx in transactions"
      :key="tx.id"
      class="tx-item"
      @click="$emit('edit', tx)"
    >
      <div class="tx-left">
        <span class="tx-icon">{{ categoryIcon(tx.categoryId) }}</span>
        <div class="tx-info">
          <span class="tx-category">{{ categoryName(tx.categoryId) }}</span>
          <span class="tx-date">{{ tx.date }} <span v-if="tx.note" class="tx-note">· {{ tx.note }}</span></span>
        </div>
      </div>
      <div class="tx-right">
        <span class="tx-amount" :class="tx.type">
          {{ tx.type === 'income' ? '+' : '-' }}{{ tx.amount.toFixed(2) }}
        </span>
        <button class="btn-delete" @click.stop="$emit('delete', tx)">×</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useCategoryStore } from '../stores/category'

const categoryStore = useCategoryStore()

defineProps({
  transactions: {
    type: Array,
    required: true,
  },
})

defineEmits(['edit', 'delete'])

function categoryIcon(id) {
  const cat = categoryStore.getCategoryById(id)
  return cat ? cat.icon : '📌'
}

function categoryName(id) {
  const cat = categoryStore.getCategoryById(id)
  return cat ? cat.name : '未知'
}
</script>

<style scoped>
.tx-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.empty {
  text-align: center;
  color: #bbb;
  padding: 40px 0;
  font-size: 14px;
}

.tx-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #fff;
  padding: 14px 16px;
  border-radius: 10px;
  box-shadow: 0 1px 2px rgba(0,0,0,0.05);
  cursor: pointer;
  transition: transform 0.15s;
}

.tx-item:active {
  transform: scale(0.98);
}

.tx-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.tx-icon {
  font-size: 28px;
}

.tx-info {
  display: flex;
  flex-direction: column;
}

.tx-category {
  font-size: 15px;
  font-weight: 500;
  color: #333;
}

.tx-date {
  font-size: 12px;
  color: #aaa;
  margin-top: 2px;
}

.tx-note {
  color: #ccc;
}

.tx-right {
  display: flex;
  align-items: center;
  gap: 8px;
}

.tx-amount {
  font-size: 17px;
  font-weight: 700;
}

.tx-amount.income {
  color: #10b981;
}

.tx-amount.expense {
  color: #ef4444;
}

.btn-delete {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  border: none;
  background: #fee2e2;
  color: #ef4444;
  font-size: 14px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.2s;
}

.btn-delete:hover {
  background: #fecaca;
}
</style>
