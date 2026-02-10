

import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios"

export const fetchProducts=createAsyncThunk("products/fetchProducts",
    async ()=>{
        const res=await axios.get("https://fakestoreapi.com/products")
        return res
    }
)
export  type Product={
    id:number,
    title:string,
    price:number,
    image:string,
    category:string,
    description:string,
}


export type Tproduct={
    items:Product[],
    filtered:Product[],
    status:"idle" | "loading" | "succeeded" | "failed"
}
const initialState:Tproduct={
        items:[],
        filtered:[],
        status:"idle",
    }
const productsSlice=createSlice({
    name:"products",
    initialState,
    reducers:{
        filerByCategory:(state,action)=>{
            if(action.payload==="all"){
                state.filtered=state.items
            }else{
                console.log(action.payload);
                
                state.filtered=state.items.filter(item=>action.payload.includes(item.category))
            }
        }
    },
    extraReducers:(builder)=>{
        builder.addCase(fetchProducts.pending,(state)=>{
            state.status="loading"
        })

        .addCase(fetchProducts.fulfilled,(state,action)=>{
            state.items=action.payload.data
            state.filtered=action.payload.data
            state.status="succeeded"
        })

        .addCase(fetchProducts.rejected,(state)=>{
            state.status="failed"
        })
    }
})


export const {filerByCategory}=productsSlice.actions
export default productsSlice.reducer