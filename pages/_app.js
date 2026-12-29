import 'nprogress/nprogress.css'
import '../styles/globals.css'

import Head from 'next/head'
import { generateDefaultSeo } from 'next-seo/pages'

import SEO from '../next-seo.config.js'
import { ProgressBar } from '../components/ProgressBar'

const MyApp = ({ Component, pageProps }) => {
  return (
    <>
      <ProgressBar />
      <Head>{generateDefaultSeo(SEO)}</Head>
      <Component {...pageProps} />
    </>
  )
}

export default MyApp
