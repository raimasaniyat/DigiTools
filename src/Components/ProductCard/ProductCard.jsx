import { useState } from "react";
import { toast } from "react-toastify";

const ProductCard = ({product, carts, setCarts}) => {
    
    const [buy, setBuy] = useState(false)
    const handleBuy = () => {
        setBuy(true)

        const isFound = carts.find((pdct) => pdct.id === product.id)
        if(isFound){
            toast.error("product is already in the cart")
            return;
        }

        setCarts([...carts, product])
        toast.success("successfully added item")
    }

    return (
        <div className="section-wrapper border border-gray-300 rounded-2xl px-4 pt-4 pb-2 relative h-96">
                        <div className="product-topper flex justify-between">
                            <div><img src={product.icon} alt="image" /></div>
                            <div className="absolute top-1 right-3">{product.tag}</div>
                        </div>
                        <div>
                            <h5 className="my-1.5 text-2xl font-semibold">{product.name}</h5>
                        <p className="text-[#627382]">{product.description}</p>
                        <h5 className="text-2xl bold my-2">${product.price}/{product.period}</h5>
                        <p className="text-[#627382]">{product.features}</p>
                        <button onClick={handleBuy} className="bg-linear-to-r from-purple-800 to-purple-500 w-2xs px-8 py-1.5 mx-auto absolute bottom-4 left-[12.5%] rounded-full font-semibold text-lg text-white border border-transparent">
                        {buy ? "View" : "Buy Now"}
                        </button>
                        </div>
                        </div>
    );
};

export default ProductCard;