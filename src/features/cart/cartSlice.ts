import { createSlice } from "@reduxjs/toolkit";
import type { Product } from "../products/productSlice";


export type TCart={
    items:(Product & {quantity:number})[],
}

const initialState:TCart={
        items:[],  
    }

const cartSlice=createSlice({
    name:"cart",
    initialState,
    reducers:{
        addToCart:(state,action)=>{
            const addedItem=state.items.find(item=>item.id===action.payload.id)
            if(addedItem){
                addedItem.quantity+=1
            }
            else{
            state.items.push({...action.payload,quantity:1})
            }

        },

        removeFromCart:(state,action)=>{
            state.items =state.items.filter(item=>item.id!==action.payload.id)

        },

        removeAllFromCart:(state)=>{
            state.items=[]
        }
    }
})



export const {addToCart,removeFromCart,removeAllFromCart}=cartSlice.actions
export default cartSlice.reducer