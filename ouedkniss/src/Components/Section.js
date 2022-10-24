import React from 'react'
import Ads from './Adverts/Ads'
import TypeProd from './Category/TypeProd'

export default function Section() {
  return (
    <>
      <div class="flex-col mx-5 md:mx-20 space-y-3">
        <Ads/>
        <TypeProd/>
        
    </div>
    </>
  )
}
