import { createSlice } from "@reduxjs/toolkit";




const cartSlice=createSlice({
    name:"cart",
    initialState:{
        items:[],   
    },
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

        }
    }
})



export const {addToCart,removeFromCart}=cartSlice.actions
export default cartSlice.reducer