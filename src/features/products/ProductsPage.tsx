import { useDispatch, useSelector } from "react-redux"
import { fetchProducts, filerByCategory } from "./productSlice"
import { useEffect, useState } from "react"
import type { AppDispatch, RootState } from "../../app/store"
import ProductsCart from "../../components/ProductCart"






const ProductsPage = () => {

    const dispatch = useDispatch<AppDispatch>()

    const [filteredCategories, setFilteredCategories] = useState<string[]>([])

    const { items, filtered, status } = useSelector((state: RootState) => state.product)

    useEffect(() => {
        dispatch(fetchProducts())
    }, [])


    const categories = [...new Set(items.map(item => item.category))]

    const changeCategory = (e: React.ChangeEvent<HTMLInputElement>) => {

        let updatedCategories = [...filteredCategories]

        if (e.target.checked) {
            updatedCategories.push(e.target.value)
        } else {
            updatedCategories = filteredCategories.filter(cat => cat != e.target.value)
        }
        console.log(updatedCategories,"up");
        
        if (updatedCategories.length == 0) {
            setFilteredCategories(updatedCategories)
            dispatch(filerByCategory("all"))

        }else{

            setFilteredCategories(updatedCategories)
            dispatch(filerByCategory(updatedCategories))
        }


    }
    const clearFilter = () => {
        setFilteredCategories([])
        dispatch(filerByCategory("all"))
    }




    if (status == "loading") {
        return <p className="text-center text-gray-500 mt-10">Loading...</p>
    } else if (status == "failed") {
        return <p className="text-center text-gray-500 mt-10">Something went wrong.</p>
    }

    return (


        <>

            <div className=" ">
                <h1 className="text-2xl font-bold">Products</h1>

                <div className="flex items-center justify-between mt-6 mb-3 ">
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
                <div className="flex  gap-2 mb-4 ">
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

                            <ProductsCart key={product.id} product={product} />

                        ))}
                    </div>
                </div>
            </div>

        </>
    )
}

export default ProductsPage