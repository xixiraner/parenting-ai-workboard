// 注册 Service Worker 并强制更新缓存
export function registerSW() {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', async () => {
      try {
        // 先注销所有旧 Service Worker
        const registrations = await navigator.serviceWorker.getRegistrations()
        for (const reg of registrations) {
          await reg.unregister()
        }
        
        // 清除所有缓存
        if ('caches' in window) {
          const cacheNames = await caches.keys()
          for (const name of cacheNames) {
            await caches.delete(name)
          }
        }

        // 注册新的 Service Worker
        const reg = await navigator.serviceWorker.register('/sw.js')
        // 立即激活新版本
        if (reg.waiting) {
          reg.waiting.postMessage({ type: 'SKIP_WAITING' })
        }
        reg.addEventListener('updatefound', () => {
          const newWorker = reg.installing
          if (newWorker) {
            newWorker.addEventListener('statechange', () => {
              if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                // 新版本已就绪，强制刷新页面
                window.location.reload()
              }
            })
          }
        })
      } catch {
        // 注册失败不影响正常使用
      }
    })
  }
}
