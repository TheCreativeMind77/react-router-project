import { Routes } from "react-router-dom";
import { Route } from "react-router-dom";
import Home from "./component/navbar/pages/Home";
import Product from "./component/navbar/pages/Product";
import Contact from "./component/navbar/pages/Contact";
import About from "./component/navbar/pages/About";
const AppRouters = () => {
  return (
    <div>
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/product" element={<Product />} />
            <Route path="/contact" element={<Contact />} />
        </Routes>
    </div>
  )
}

export default AppRouters