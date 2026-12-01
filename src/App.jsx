import { Route, Routes } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import DashboardLayout from "./layouts/DashboardLayout";
import ProductsLayout from "./layouts/ProductsLayout";
import SingleProduct from "./components/SingleProduct";

export default function App() {
  return (
    <div className="">
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<h1>Home Page</h1>} />
          <Route path={"about"} element={<h1>About Page</h1>} />
          {/* Dashboard Layout */}
          <Route path={"dashboard"} element={<DashboardLayout />}>
            {/* children */}
            <Route index element={<h1>Overview</h1>} />
            <Route path="profile" element={<h1>Profile</h1>} />
            <Route path="settings" element={<h1>Settings</h1>} />
            <Route path="orders" element={<h1>Orders</h1>} />
          </Route>
          {/* Products Layout */}
          <Route path={"products"} element={<ProductsLayout />}>
            <Route
              index
              element={
                <h1 className="text-2xl text-red-500">Choose a Product</h1>
              }
            />
            <Route path="product/:id" element={<SingleProduct />} />
          </Route>
          <Route path={"users"} element={<h1>Users Page</h1>} />
        </Route>
      </Routes>
    </div>
  );
}
