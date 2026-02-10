import { combineReducers } from "redux"


import productReducer from "../features/products/productSlice"
import cartReducer from "../features/cart/cartSlice"
import { configureStore } from "@reduxjs/toolkit"
import { persistStore, persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage"
import walletReducer from "../features/wallet/walletSlice"



const rootReducer=combineReducers({
    product:productReducer,
    cart:cartReducer,
    wallet:walletReducer,
})


const persistConfig={
    key:"root",
    storage,
    whitelist:["cart","wallet"]
}

const persistedReducer=persistReducer(persistConfig,rootReducer)

export const store=configureStore({
    
    reducer:persistedReducer

})

export const persistor=persistStore(store)

export type RootState=ReturnType<typeof store.getState>
export type AppDispatch=typeof store.dispatch
