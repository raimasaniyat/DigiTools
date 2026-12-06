import Achievements from "./Components/Achievements/Achievements"
import Banner from "./Components/Banner/Banner"
import Footer from "./Components/Footer/Footer"
import NavBar from "./Components/Nav/NavBar"
import Pricing from "./Components/Pricing/Pricing"
import Products from "./Components/Products/Products"
import Steps from "./Components/Steps/Steps"
import WorkFlow from "./Components/WorkFlow/WorkFlow"
import Cart from "./Components/Cart/Cart"
import { useState } from "react"

const getProducts = async () => {
  const res = await fetch("/public/products.json")
  return res.json()
}
  const productPromise = getProducts()

function App() {

  const [activeTab, setActiveTab] = useState("products")
  const [carts, setCarts] = useState([])

  return (
    <>
      <NavBar></NavBar>
      <Banner></Banner>
      <Achievements></Achievements>

      <div className="tabs tabs-box justify-center bg-transparent">
        <input type="radio" name="my_tabs_1" className="tab rounded-full w-40" aria-label="Products" defaultChecked onClick={() => setActiveTab("products")}/>
        <input type="radio" name="my_tabs_1" className="tab rounded-full w-40" aria-label={`Cart(${carts.length})`} onClick={() => setActiveTab("cart")}/>
      </div>

      {activeTab === "products" && <Products productPromise={productPromise} carts={carts} setCarts={setCarts} ></Products>}
      {activeTab === "cart" && <Cart carts={carts} setCarts={setCarts}></Cart>}
      <Steps></Steps>
      <Pricing></Pricing>
      <WorkFlow></WorkFlow>
      <Footer></Footer>
    </>
  )
}

export default App
