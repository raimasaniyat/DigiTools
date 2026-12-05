import { use } from "react";

const Products = ({productPromise}) => {
    const products = use(productPromise)
    console.log(products)

    return (
        <div>
            <>
                <div className="section-header w-125 mx-auto py-10 text-center">
                    <h3 className="text-4xl font-bold mb-2 ">Premium Digital Tools</h3>
                    <p>Choose from our curated collection of premium digital products designed to boost your productivity and creativity.</p>
                </div>
                
                    
                    <div className="section-container grid grid-cols-3 gap-10 max-w-7xl mx-auto px-6">
                        {products.map(product => <div className="section-wrapper border border-gray-300 rounded-2xl px-4 pt-4 pb-2 relative h-96">
                        <div className="product-topper flex justify-between">
                            <div><img src={product.icon} alt="image" /></div>
                            <div className="absolute top-1 right-3">{product.tag}</div>
                        </div>
                        <div>
                            <h5 className="my-1.5 text-2xl font-semibold">{product.name}</h5>
                        <p className="text-[#627382]">{product.description}</p>
                        <h5 className="text-2xl bold my-2">${product.price}/{product.period}</h5>
                        <p className="text-[#627382]">{product.features}</p>
                        <button className="bg-linear-to-r from-purple-800 to-purple-500 w-2xs px-8 py-1.5 mx-auto absolute bottom-4 left-[12.5%] rounded-full font-semibold text-lg text-white border border-transparent">
                        Buy Now
                        </button>
                        </div>
                    </div>
                    )}
                    </div>
                
        </>
        </div>
    );
};

export default Products;