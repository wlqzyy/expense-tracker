import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { load, save } from '../utils/storage'

const STORAGE_KEY = 'transactions'

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8)
}

export const useTransactionStore = defineStore('transaction', () => {
  const transactions = ref([])

  function init() {
    const saved = load(STORAGE_KEY)
    if (saved) {
      transactions.value = saved
    }
  }

  function persist() {
    save(STORAGE_KEY, transactions.value)
  }

  // 按时间倒序排列
  const sortedTransactions = computed(() =>
    [...transactions.value].sort((a, b) => b.createdAt - a.createdAt)
  )

  function addTransaction(data) {
    const tx = {
      id: generateId(),
      type: data.type,
      amount: Number(data.amount),
      categoryId: data.categoryId,
      date: data.date,
      note: data.note || '',
      createdAt: Date.now(),
    }
    transactions.value.push(tx)
    persist()
    return tx
  }

  function updateTransaction(id, updates) {
    const tx = transactions.value.find(t => t.id === id)
    if (tx) {
      Object.assign(tx, updates)
      persist()
    }
  }

  function deleteTransaction(id) {
    const idx = transactions.value.findIndex(t => t.id === id)
    if (idx > -1) {
      transactions.value.splice(idx, 1)
      persist()
    }
  }

  // 获取指定月份的交易
  function getByMonth(year, month) {
    const prefix = `${year}-${String(month).padStart(2, '0')}`
    return transactions.value.filter(t => t.date.startsWith(prefix))
  }

  // 计算月度汇总
  function getMonthSummary(year, month) {
    const monthTxs = getByMonth(year, month)
    let income = 0
    let expense = 0
    monthTxs.forEach(t => {
      if (t.type === 'income') income += t.amount
      else expense += t.amount
    })
    return { income, expense, balance: income - expense }
  }

  // 获取最近 N 条交易
  function getRecent(n = 5) {
    return sortedTransactions.value.slice(0, n)
  }

  // 获取近 N 个月的数据用于图表
  function getRecentMonthsData(n = 6) {
    const now = new Date()
    const result = []
    for (let i = n - 1; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1)
      const year = d.getFullYear()
      const month = d.getMonth() + 1
      const summary = getMonthSummary(year, month)
      result.push({
        year,
        month,
        label: `${month}月`,
        ...summary,
      })
    }
    return result
  }

  // 筛选交易
  function filterTransactions({ year, month, type, categoryId } = {}) {
    let result = [...transactions.value]

    if (year && month) {
      const prefix = `${year}-${String(month).padStart(2, '0')}`
      result = result.filter(t => t.date.startsWith(prefix))
    }

    if (type) {
      result = result.filter(t => t.type === type)
    }

    if (categoryId) {
      result = result.filter(t => t.categoryId === categoryId)
    }

    return result.sort((a, b) => b.createdAt - a.createdAt)
  }

  // 获取所有出现过的年月
  const availableMonths = computed(() => {
    const months = new Set()
    transactions.value.forEach(t => {
      if (t.date) {
        months.add(t.date.slice(0, 7))
      }
    })
    return [...months].sort().reverse()
  })

  init()

  return {
    transactions,
    sortedTransactions,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    getByMonth,
    getMonthSummary,
    getRecent,
    getRecentMonthsData,
    filterTransactions,
    availableMonths,
  }
})
