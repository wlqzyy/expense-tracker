<template>
  <div class="home">
    <header class="page-header">
      <h1>💰 记账本</h1>
      <span class="header-date">{{ todayStr }}</span>
    </header>

    <SummaryCards :summary="currentMonthSummary" />

    <MonthChart :data="recentMonthsData" />

    <div class="section">
      <div class="section-header">
        <h3>最近交易</h3>
        <router-link to="/transactions" class="link-all">查看全部 →</router-link>
      </div>
      <TransactionList
        :transactions="recentTransactions"
        @edit="openEdit"
        @delete="handleDelete"
      />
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
import SummaryCards from '../components/SummaryCards.vue'
import MonthChart from '../components/MonthChart.vue'
import TransactionList from '../components/TransactionList.vue'
import TransactionForm from '../components/TransactionForm.vue'
import { useTransactionStore } from '../stores/transaction'

const txStore = useTransactionStore()

const todayStr = computed(() => {
  const d = new Date()
  return `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日`
})

const now = new Date()
const currentMonthSummary = computed(() =>
  txStore.getMonthSummary(now.getFullYear(), now.getMonth() + 1)
)

const recentMonthsData = computed(() => txStore.getRecentMonthsData(6))
const recentTransactions = computed(() => txStore.getRecent(5))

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
.home {
  padding-bottom: 80px;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.page-header h1 {
  font-size: 24px;
  font-weight: 700;
}

.header-date {
  font-size: 13px;
  color: #aaa;
}

.section {
  margin-bottom: 20px;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.section-header h3 {
  font-size: 16px;
  font-weight: 600;
}

.link-all {
  font-size: 13px;
  color: var(--primary, #4f46e5);
  text-decoration: none;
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
  transition: transform 0.2s, box-shadow 0.2s;
}

.fab:hover {
  transform: scale(1.05);
  box-shadow: 0 6px 16px rgba(79, 70, 229, 0.5);
}
</style>
