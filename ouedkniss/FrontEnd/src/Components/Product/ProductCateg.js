import React from 'react'
import Sponsored from './Sponsored'

export default function ProductCateg() {
    const prod = ["Sponsored", "stores", "Cars", "Equipment"]

    
    return (
        <>
            <div>
                <h4>{prod[0]}</h4>
                <Sponsored />
            </div>

        </>
    )
}
