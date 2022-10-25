import React from 'react'
import Ads from './Adverts/Ads'
import TypeProd from './Category/TypeProd'
import ProductCateg from './Product/ProductCateg'

export default function Section() {
  return (
    <>
      <div class="flex-col mx-5 md:mx-20 space-y-3">
        <Ads/>
        <TypeProd/>
        <ProductCateg/>
    </div>
    </>
  )
}
