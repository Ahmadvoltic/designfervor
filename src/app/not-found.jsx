import dynamic from 'next/dynamic'
import React from 'react'
const NotFound = dynamic(()=>import('@/pages/NotFound/page'),{ssr:true})

const NotFoundPage = () => {
  return (
    <>
      <NotFound />
    </>
  )
}

export default NotFoundPage
