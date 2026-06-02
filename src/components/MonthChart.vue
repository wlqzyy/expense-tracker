<template>
  <div class="month-chart">
    <h3 class="chart-title">近{{ data.length }}月收支趋势</h3>
    <div class="chart-container">
      <div class="chart-y-axis">
        <span v-for="tick in yTicks" :key="tick" class="y-tick">{{ tick }}</span>
      </div>
      <div class="chart-bars">
        <div v-for="item in data" :key="item.label" class="bar-group">
          <div class="bars">
            <div
              class="bar income-bar"
              :style="{ height: barHeight(item.income) + '%' }"
              :title="'收入: ' + item.income"
            ></div>
            <div
              class="bar expense-bar"
              :style="{ height: barHeight(item.expense) + '%' }"
              :title="'支出: ' + item.expense"
            ></div>
          </div>
          <span class="bar-label">{{ item.label }}</span>
        </div>
      </div>
    </div>
    <div class="legend">
      <span class="legend-item"><span class="dot income-dot"></span>收入</span>
      <span class="legend-item"><span class="dot expense-dot"></span>支出</span>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  data: {
    type: Array,
    required: true,
  },
})

const maxValue = computed(() => {
  if (!props.data.length) return 1
  const max = Math.max(
    ...props.data.map(d => Math.max(d.income, d.expense))
  )
  return max || 1
})

function barHeight(val) {
  return Math.max((val / maxValue.value) * 100, 2)
}

const yTicks = computed(() => {
  const step = maxValue.value / 4
  return Array.from({ length: 5 }, (_, i) => {
    const v = Math.round(step * (4 - i))
    if (v >= 10000) return (v / 10000).toFixed(1) + '万'
    if (v >= 1000) return (v / 1000).toFixed(1) + 'k'
    return v
  })
})
</script>

<style scoped>
.month-chart {
  background: #fff;
  border-radius: 12px;
  padding: 16px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.08);
  margin-bottom: 20px;
}

.chart-title {
  font-size: 15px;
  font-weight: 600;
  margin-bottom: 16px;
  color: #333;
}

.chart-container {
  display: flex;
  height: 160px;
}

.chart-y-axis {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  width: 40px;
  padding-right: 4px;
}

.y-tick {
  font-size: 10px;
  color: #bbb;
  text-align: right;
}

.chart-bars {
  flex: 1;
  display: flex;
  align-items: flex-end;
  gap: 8px;
  border-left: 1px solid #eee;
  border-bottom: 1px solid #eee;
  padding-left: 8px;
}

.bar-group {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  height: 100%;
}

.bars {
  flex: 1;
  display: flex;
  align-items: flex-end;
  gap: 3px;
  width: 100%;
  justify-content: center;
}

.bar {
  width: 10px;
  border-radius: 3px 3px 0 0;
  transition: height 0.3s;
  min-height: 2px;
}

.income-bar {
  background: linear-gradient(to top, #10b981, #34d399);
}

.expense-bar {
  background: linear-gradient(to top, #ef4444, #f87171);
}

.bar-label {
  font-size: 11px;
  color: #999;
  margin-top: 6px;
}

.legend {
  display: flex;
  justify-content: center;
  gap: 20px;
  margin-top: 12px;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  color: #666;
}

.dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}

.income-dot {
  background: #10b981;
}

.expense-dot {
  background: #ef4444;
}
</style>
