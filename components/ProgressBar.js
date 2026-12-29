import { useRouter } from 'next/router'
import NProgress from 'nprogress'
import { useEffect } from 'react'

export const ProgressBar = () => {
  const { events } = useRouter()

  useEffect(() => {
    let timer

    const start = () => {
      clearTimeout(timer)
      NProgress.set(0.3)
      NProgress.start()
    }
    const stop = () => {
      clearTimeout(timer)
      timer = setTimeout(() => NProgress.done(true), 200)
    }

    events.on('routeChangeStart', start)
    events.on('routeChangeComplete', stop)
    events.on('routeChangeError', stop)

    return () => {
      events.off('routeChangeStart', start)
      events.off('routeChangeComplete', stop)
      events.off('routeChangeError', stop)
    }
  }, [events])

  return null
}
