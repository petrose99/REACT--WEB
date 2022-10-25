import React from 'react'
import Product from './Product'

export default function ProductCateg(props) {
    const prod = ["Sponsored","stores"]
    return (
        <>
            <div>
                <h4>{prod[0]}</h4>
            </div>
            
            <Product
                title="bmw series 1 2010"
                details= {[2010, "10000km","electric"]}
                price = "M5000"
                location =  "maseru"
                image= "https://picsum.photos/id/1071/200/300"
                date = "13 days ago"
            />
        </>
    )
}
