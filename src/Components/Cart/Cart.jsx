import { toast } from "react-toastify";

const Cart = ({carts, setCarts}) => {
    
    const totalPrice = carts.reduce((sum, item)=> sum + item.price, 0)
    const handlePrice = () => {
        setCarts([])
        toast.success("successfully paid")
    }
    const handleDelete = (cart) =>{
        const filteredArray = carts.filter(c => c.id !== cart.id)
        setCarts(filteredArray)
        
        toast.success("successfully removed")
    }

    return (
        <div>
            <div className="section-header w-125 mx-auto py-10 text-center">
                <h3 className="text-4xl font-bold mb-2 ">Premium Digital Tools</h3>
                <p>Choose from our curated collection of premium digital products designed to boost your productivity and creativity.</p>
            </div>
            <div className="max-w-6xl w-full mx-auto p-5 border border-gray-300 rounded-2xl">
                <h3 className="text-2xl font-semibold">Your Cart</h3>
                {carts.map(cart => <div className="w-280 p-5 bg-gray-100 border border-gray-300 rounded-2xl mt-4">
                    <div className="flex justify-between items-center">
                        <div className="flex justify-between gap-4"><img src={cart.icon} alt="icon" /> <div className="w-200"><h5 className="text-[20px] font-semibold">{cart.name}</h5> <p className="text-[#627382]">{cart.price}</p></div></div>
                        <div> <button onClick={()=>handleDelete(cart)}>Remove</button> </div></div> 
                    </div>)}
                    <div className="flex justify-between mt-4">
                        <div><h4 className="text-[#627382]">Total</h4></div>
                        <div><h4 className="text-2xl">${totalPrice}</h4></div>
                    </div>
                    <button onClick={handlePrice} className="bg-linear-to-r from-purple-800 to-purple-500 w-100 px-8 py-1.5 mt-13 rounded-full font-semibold text-lg  flex justify-center gap-3 group text-white border border-transparent text-center mx-auto">Proceed to Checkout</button>
            </div>
        </div>
    );
};

export default Cart;