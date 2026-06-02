const PREFIX = 'et_'

export function load(key) {
  try {
    const raw = localStorage.getItem(PREFIX + key)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function save(key, data) {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(data))
  } catch {
    console.error('保存数据失败')
  }
}

export function remove(key) {
  localStorage.removeItem(PREFIX + key)
}
