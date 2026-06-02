<template>
  <div class="transactions-page">
    <header class="page-header">
      <h1>💳 账单</h1>
    </header>

    <!-- 筛选栏 -->
    <div class="filter-bar">
      <select v-model="filterType" class="filter-select">
        <option value="">全部类型</option>
        <option value="expense">支出</option>
        <option value="income">收入</option>
      </select>
      <select v-model="filterMonth" class="filter-select">
        <option value="">全部月份</option>
        <option v-for="m in txStore.availableMonths" :key="m" :value="m">
          {{ m }}
        </option>
      </select>
    </div>

    <!-- 月份汇总 -->
    <div v-if="filterMonth" class="month-summary">
      <span>收入 <strong class="income">+{{ filterSummary.income.toFixed(2) }}</strong></span>
      <span>支出 <strong class="expense">-{{ filterSummary.expense.toFixed(2) }}</strong></span>
      <span>结余 <strong :class="filterSummary.balance >= 0 ? 'income' : 'expense'">
        {{ filterSummary.balance >= 0 ? '+' : '' }}{{ filterSummary.balance.toFixed(2) }}
      </strong></span>
    </div>

    <TransactionList
      :transactions="filteredTransactions"
      @edit="openEdit"
      @delete="handleDelete"
    />

    <div v-if="filteredTransactions.length === 0 && txStore.transactions.length > 0" class="empty-hint">
      没有符合筛选条件的记录
    </div>

    <!-- 添加按钮 -->
    <button class="fab" @click="showForm = true">+</button>

    <TransactionForm
      :visible="showForm"
      :edit-data="editingTx"
      @close="closeForm"
      @submit="handleSubmit"
    />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import TransactionList from '../components/TransactionList.vue'
import TransactionForm from '../components/TransactionForm.vue'
import { useTransactionStore } from '../stores/transaction'

const txStore = useTransactionStore()

const filterType = ref('')
const filterMonth = ref('')

// 默认选中当前月份
const now = new Date()
const currentMonthStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`
filterMonth.value = txStore.availableMonths.includes(currentMonthStr) ? currentMonthStr : ''

const filteredTransactions = computed(() => {
  const filters = {}
  if (filterMonth.value) {
    const [y, m] = filterMonth.value.split('-')
    filters.year = parseInt(y)
    filters.month = parseInt(m)
  }
  if (filterType.value) filters.type = filterType.value
  return txStore.filterTransactions(filters)
})

const filterSummary = computed(() => {
  if (!filterMonth.value) return { income: 0, expense: 0, balance: 0 }
  const [y, m] = filterMonth.value.split('-')
  return txStore.getMonthSummary(parseInt(y), parseInt(m))
})

const showForm = ref(false)
const editingTx = ref(null)

function openEdit(tx) {
  editingTx.value = tx
  showForm.value = true
}

function closeForm() {
  showForm.value = false
  editingTx.value = null
}

function handleSubmit(data) {
  if (editingTx.value) {
    txStore.updateTransaction(editingTx.value.id, data)
  } else {
    txStore.addTransaction(data)
  }
  closeForm()
}

function handleDelete(tx) {
  if (confirm('确定删除这条记录吗？')) {
    txStore.deleteTransaction(tx.id)
  }
}
</script>

<style scoped>
.transactions-page {
  padding-bottom: 80px;
}

.page-header {
  margin-bottom: 16px;
}

.page-header h1 {
  font-size: 24px;
  font-weight: 700;
}

.filter-bar {
  display: flex;
  gap: 10px;
  margin-bottom: 16px;
}

.filter-select {
  flex: 1;
  padding: 8px 12px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  font-size: 14px;
  background: #fff;
  outline: none;
  color: #333;
}

.month-summary {
  display: flex;
  justify-content: space-around;
  background: #fff;
  border-radius: 10px;
  padding: 12px;
  margin-bottom: 16px;
  font-size: 13px;
  color: #888;
  box-shadow: 0 1px 2px rgba(0,0,0,0.05);
}

.month-summary .income { color: #10b981; }
.month-summary .expense { color: #ef4444; }

.empty-hint {
  text-align: center;
  color: #bbb;
  padding: 30px 0;
  font-size: 14px;
}

.fab {
  position: fixed;
  bottom: 80px;
  right: 20px;
  width: 56px;
  height: 56px;
  border-radius: 50%;
  border: none;
  background: var(--primary, #4f46e5);
  color: #fff;
  font-size: 28px;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(79, 70, 229, 0.4);
  z-index: 50;
  transition: transform 0.2s;
}

.fab:hover {
  transform: scale(1.05);
}
</style>
