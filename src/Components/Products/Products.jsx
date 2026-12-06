import { use } from "react";
import ProductCard from "../ProductCard/ProductCard";

const Products = ({productPromise, carts, setCarts}) => {
    const products = use(productPromise)

    return (
        <div>
            <>
                <div className="section-header w-125 mx-auto py-10 text-center">
                    <h3 className="text-4xl font-bold mb-2 ">Premium Digital Tools</h3>
                    <p>Choose from our curated collection of premium digital products designed to boost your productivity and creativity.</p>
                </div>
                
                    
                    <div className="section-container grid grid-cols-3 gap-10 max-w-7xl mx-auto px-6">
                        {products.map(product => 
                        <ProductCard key={product.id} product={product} carts={carts} setCarts={setCarts}></ProductCard>
                    )}
                    </div>
                
        </>
        </div>
    );
};

export default Products;