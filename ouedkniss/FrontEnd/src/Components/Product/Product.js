import React from 'react'

export default function Product(props) {
    return (
        <>

            <div class="w-sm  bg-white rounded-lg border border-gray-200">
                <a href="#">
                    <img class="rounded-t-lg" src="https://picsum.photos/id/1071/200/200" alt="" />
                
                <div class="p-5">
                    <div class>
                        
                        <h5 class="mb-2 text-1xl font-bold text-gray-900">{props.title}</h5>
                    </div>
                    <div>
                        <p>{props.price}</p>
                    </div>
                    <div>
                        <p>{props.location}</p>
                    </div>
                    <div>
                        <p>{props.date}</p>
                    </div>
                </div>
                </a>
            </div>

        </>
    )
}
