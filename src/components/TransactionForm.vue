<template>
  <teleport to="body">
    <div v-if="visible" class="modal-overlay" @click.self="$emit('close')">
      <div class="modal-content">
        <div class="modal-header">
          <h3>{{ isEdit ? '编辑记录' : '添加记录' }}</h3>
          <button class="btn-close" @click="$emit('close')">×</button>
        </div>

        <form @submit.prevent="handleSubmit">
          <!-- 收入/支出切换 -->
          <div class="type-switch">
            <button
              type="button"
              class="type-btn income"
              :class="{ active: form.type === 'income' }"
              @click="form.type = 'income'"
            >收入</button>
            <button
              type="button"
              class="type-btn expense"
              :class="{ active: form.type === 'expense' }"
              @click="form.type = 'expense'"
            >支出</button>
          </div>

          <!-- 金额 -->
          <div class="form-group">
            <label>金额</label>
            <div class="amount-input-wrap">
              <span class="currency">¥</span>
              <input
                v-model="form.amount"
                type="number"
                step="0.01"
                min="0"
                placeholder="0.00"
                required
                class="amount-input"
              />
            </div>
          </div>

          <!-- 分类 -->
          <div class="form-group">
            <label>分类</label>
            <div class="category-grid">
              <button
                v-for="cat in currentCategories"
                :key="cat.id"
                type="button"
                class="cat-btn"
                :class="{ selected: form.categoryId === cat.id }"
                @click="form.categoryId = cat.id"
              >
                <span class="cat-icon">{{ cat.icon }}</span>
                <span class="cat-name">{{ cat.name }}</span>
              </button>
            </div>
          </div>

          <!-- 日期 -->
          <div class="form-group">
            <label>日期</label>
            <input v-model="form.date" type="date" required class="form-input" />
          </div>

          <!-- 备注 -->
          <div class="form-group">
            <label>备注</label>
            <input v-model="form.note" type="text" placeholder="选填" class="form-input" />
          </div>

          <button type="submit" class="btn-submit">
            {{ isEdit ? '保存修改' : '添加记录' }}
          </button>
        </form>
      </div>
    </div>
  </teleport>
</template>

<script setup>
import { reactive, computed, watch } from 'vue'
import { useCategoryStore } from '../stores/category'

const props = defineProps({
  visible: Boolean,
  editData: Object,
})

const emit = defineEmits(['close', 'submit'])

const isEdit = computed(() => !!props.editData)

const categoryStore = useCategoryStore()

const currentCategories = computed(() =>
  categoryStore.categories.filter(c => c.type === form.type)
)

const form = reactive({
  type: 'expense',
  amount: '',
  categoryId: '',
  date: new Date().toISOString().slice(0, 10),
  note: '',
})

// 监听弹窗打开，填充编辑数据或重置
watch(() => props.visible, (val) => {
  if (val) {
    if (props.editData) {
      form.type = props.editData.type
      form.amount = String(props.editData.amount)
      form.categoryId = props.editData.categoryId
      form.date = props.editData.date
      form.note = props.editData.note || ''
    } else {
      resetForm()
    }
  }
})

function resetForm() {
  form.type = 'expense'
  form.amount = ''
  form.categoryId = ''
  form.date = new Date().toISOString().slice(0, 10)
  form.note = ''
}

function handleSubmit() {
  if (!form.amount || Number(form.amount) <= 0) return
  if (!form.categoryId) {
    alert('请选择分类')
    return
  }

  emit('submit', {
    type: form.type,
    amount: Number(form.amount),
    categoryId: form.categoryId,
    date: form.date,
    note: form.note,
  })
}
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0,0,0,0.4);
  display: flex;
  align-items: flex-end;
  justify-content: center;
  z-index: 200;
  animation: fadeIn 0.2s;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.modal-content {
  background: #fff;
  border-radius: 20px 20px 0 0;
  width: 100%;
  max-width: 480px;
  max-height: 85vh;
  overflow-y: auto;
  padding: 20px 20px 30px;
  animation: slideUp 0.25s;
}

@keyframes slideUp {
  from { transform: translateY(100%); }
  to { transform: translateY(0); }
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.modal-header h3 {
  font-size: 18px;
  font-weight: 600;
}

.btn-close {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  border: none;
  background: #f3f4f6;
  font-size: 18px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}

.type-switch {
  display: flex;
  background: #f3f4f6;
  border-radius: 10px;
  padding: 3px;
  margin-bottom: 20px;
}

.type-btn {
  flex: 1;
  padding: 10px;
  border: none;
  border-radius: 8px;
  font-size: 15px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
  background: transparent;
  color: #666;
}

.type-btn.income.active {
  background: #10b981;
  color: #fff;
}

.type-btn.expense.active {
  background: #ef4444;
  color: #fff;
}

.form-group {
  margin-bottom: 16px;
}

.form-group label {
  display: block;
  font-size: 13px;
  color: #888;
  margin-bottom: 8px;
  font-weight: 500;
}

.amount-input-wrap {
  display: flex;
  align-items: center;
  border-bottom: 2px solid #e5e7eb;
  padding-bottom: 4px;
  transition: border-color 0.2s;
}

.amount-input-wrap:focus-within {
  border-color: var(--primary, #4f46e5);
}

.currency {
  font-size: 28px;
  font-weight: 700;
  color: #333;
  margin-right: 4px;
}

.amount-input {
  flex: 1;
  border: none;
  outline: none;
  font-size: 28px;
  font-weight: 700;
  color: #333;
  width: 100%;
}

.form-input {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  font-size: 15px;
  outline: none;
  transition: border-color 0.2s;
  box-sizing: border-box;
}

.form-input:focus {
  border-color: var(--primary, #4f46e5);
}

.category-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.cat-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 10px 12px;
  border: 1.5px solid #e5e7eb;
  border-radius: 10px;
  background: #fff;
  cursor: pointer;
  transition: all 0.2s;
  min-width: 60px;
}

.cat-btn.selected {
  border-color: var(--primary, #4f46e5);
  background: #eef2ff;
}

.cat-icon {
  font-size: 22px;
  margin-bottom: 4px;
}

.cat-name {
  font-size: 11px;
  color: #666;
}

.btn-submit {
  width: 100%;
  padding: 14px;
  border: none;
  border-radius: 12px;
  background: var(--primary, #4f46e5);
  color: #fff;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  margin-top: 8px;
  transition: background 0.2s;
}

.btn-submit:hover {
  background: #4338ca;
}
</style>
