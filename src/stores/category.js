import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { load, save } from '../utils/storage'

const STORAGE_KEY = 'categories'

// 预设分类
const PRESET_CATEGORIES = [
  // 支出
  { id: 'preset-food', name: '餐饮', icon: '🍜', type: 'expense', isPreset: true },
  { id: 'preset-transport', name: '交通', icon: '🚌', type: 'expense', isPreset: true },
  { id: 'preset-shopping', name: '购物', icon: '🛒', type: 'expense', isPreset: true },
  { id: 'preset-housing', name: '住房', icon: '🏠', type: 'expense', isPreset: true },
  { id: 'preset-medical', name: '医疗', icon: '💊', type: 'expense', isPreset: true },
  { id: 'preset-entertainment', name: '娱乐', icon: '🎮', type: 'expense', isPreset: true },
  { id: 'preset-education', name: '教育', icon: '📚', type: 'expense', isPreset: true },
  { id: 'preset-expense-other', name: '其他', icon: '💰', type: 'expense', isPreset: true },
  // 收入
  { id: 'preset-salary', name: '工资', icon: '💼', type: 'income', isPreset: true },
  { id: 'preset-gift', name: '红包', icon: '🎁', type: 'income', isPreset: true },
  { id: 'preset-investment', name: '投资', icon: '📈', type: 'income', isPreset: true },
  { id: 'preset-income-other', name: '其他', icon: '💰', type: 'income', isPreset: true },
]

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8)
}

export const useCategoryStore = defineStore('category', () => {
  const categories = ref([])

  function init() {
    const saved = load(STORAGE_KEY)
    if (saved && saved.length > 0) {
      categories.value = saved
    } else {
      categories.value = [...PRESET_CATEGORIES]
      save(STORAGE_KEY, categories.value)
    }
  }

  function persist() {
    save(STORAGE_KEY, categories.value)
  }

  const expenseCategories = computed(() =>
    categories.value.filter(c => c.type === 'expense')
  )

  const incomeCategories = computed(() =>
    categories.value.filter(c => c.type === 'income')
  )

  function getCategoryById(id) {
    return categories.value.find(c => c.id === id)
  }

  function addCategory(name, icon, type) {
    const newCat = {
      id: generateId(),
      name,
      icon: icon || '📌',
      type,
      isPreset: false,
    }
    categories.value.push(newCat)
    persist()
    return newCat
  }

  function updateCategory(id, updates) {
    const cat = categories.value.find(c => c.id === id)
    if (cat && !cat.isPreset) {
      Object.assign(cat, updates)
      persist()
    }
  }

  function deleteCategory(id) {
    const idx = categories.value.findIndex(c => c.id === id)
    if (idx > -1 && !categories.value[idx].isPreset) {
      categories.value.splice(idx, 1)
      persist()
    }
  }

  // 初始化加载
  init()

  return {
    categories,
    expenseCategories,
    incomeCategories,
    getCategoryById,
    addCategory,
    updateCategory,
    deleteCategory,
  }
})
