<template>
  <div class="summary-cards">
    <div class="card income-card">
      <div class="card-label">本月收入</div>
      <div class="card-amount income">+{{ formatAmount(summary.income) }}</div>
    </div>
    <div class="card expense-card">
      <div class="card-label">本月支出</div>
      <div class="card-amount expense">-{{ formatAmount(summary.expense) }}</div>
    </div>
    <div class="card balance-card">
      <div class="card-label">本月结余</div>
      <div class="card-amount" :class="summary.balance >= 0 ? 'income' : 'expense'">
        {{ summary.balance >= 0 ? '+' : '' }}{{ formatAmount(summary.balance) }}
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  summary: {
    type: Object,
    required: true,
  },
})

function formatAmount(val) {
  return val.toFixed(2)
}
</script>

<style scoped>
.summary-cards {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  margin-bottom: 20px;
}

.card {
  background: #fff;
  border-radius: 12px;
  padding: 16px 12px;
  text-align: center;
  box-shadow: 0 1px 3px rgba(0,0,0,0.08);
}

.card-label {
  font-size: 12px;
  color: #999;
  margin-bottom: 8px;
}

.card-amount {
  font-size: 18px;
  font-weight: 700;
}

.card-amount.income {
  color: #10b981;
}

.card-amount.expense {
  color: #ef4444;
}
</style>
