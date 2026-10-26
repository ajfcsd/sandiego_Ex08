import React from 'react';
import { useState } from 'react';

export default function DisplayItemList(props){
    let itemList = props.data;
    const [items, setItem] = useState(itemList);

    function totalItems(){
        
    }

    function addToCart() {
        items.map((item) => {
            console.log(item.name + "is added to the cart");
        });
    }

    return(
        <>
            <div>
                {
                    items.map((item) => {
                        return <div id="{item.id}"> {item.name} <button onClick={addToCart}>add to cart</button> </div>
                    })
                }
            </div>
        </>
    );
}