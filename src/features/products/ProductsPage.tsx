import { useDispatch, useSelector } from "react-redux"
import { fetchProducts, filerByCategory } from "./productSlice"
import { use, useEffect, useState } from "react"
import type { AppDispatch, RootState } from "../../app/store"
import { addToCart } from "../cart/cartSlice"





const ProductsPage = () => {

    const dispatch = useDispatch<AppDispatch>()

    const [filteredCategories, setFilteredCategories] = useState<string[]>([])

    const { items, filtered, status } = useSelector((state: RootState) => state.product)

    useEffect(() => {
        dispatch(fetchProducts())
    }, [])


    const categories = ["all", ...new Set(items.map(item => item.category))]

    const changeCategory = (e: React.ChangeEvent<HTMLInputElement>) => {

        let updatedCategories = [...filteredCategories]

        if (e.target.checked) {
            updatedCategories.push(e.target.value)
        } else {
            updatedCategories = filteredCategories.filter(cat => cat != e.target.value)
        }

        setFilteredCategories(updatedCategories)
        dispatch(filerByCategory(updatedCategories))

        
    }
    const clearFilter=()=>{
        setFilteredCategories([])
        dispatch(filerByCategory("all"))
    }
    return (
        <>

            <div className="p-4 ml-6 ">
                <h1 className="text-2xl font-bold">Products</h1>

                <div className="flex items-center justify-between mt-6 mb-3">
                    <h2 className="text-lg font-semibold">Filters</h2>
                    {filteredCategories.length > 0 && (
                        <button
                            onClick={clearFilter}
                            className="text-sm px-3 py-1 bg-black text-white rounded-md"
                        >
                            Clear
                        </button>
                    )}
                </div>
                <div className="flex  gap-2 mb-4">
                    {filteredCategories.map((cat) => (
                        <span key={cat} className="text-xs px-3 py-1 rounded-full bg-gray-200">
                            {cat}
                        </span>
                    ))}
                </div>
                <div className="flex gap-8">
                    <div className="w-64 bg-white rounded-lg p-4 shadow-sm">
                        <h3 className="text-lg font-semibold mb-3">Categories</h3>
                        <div className="space-y-2">
                            {categories.map((cat) => (
                                <label key={cat} className="flex items-center gap-2 cursor-pointer" >
                                    <input
                                        type="checkbox" 
                                        value={cat}
                                        onChange={changeCategory} checked={filteredCategories.includes(cat)}
                                        className="accent-black"
                                    />
                                    <span className="text-sm">{cat}</span>
                                </label>
                            ))}
                        </div>
                    </div>



                    <div className=" grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 text-center">
                        {filtered.map(product => (
                            <div
                                key={product.id}
                                className="border rounded-lg p-6 shadow flex flex-col border-gray-200  bg-gray-50 hover:bg-gray-100 duration-100"
                            >
                                <img
                                    src={product.image}
                                    className="h-40 mx-auto object-contain"
                                />

                                <h3 className="text-sm font-semibold mt-2">
                                    {product.title}
                                </h3>

                                <p className="font-bold mt-1">${product.price}</p>

                                <button
                                    onClick={() => dispatch(addToCart(product))}
                                    className="mt-auto w-full text-white py-1 rounded"
                                >
                                    Add to Cart
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

        </>
    )
}

export default ProductsPage