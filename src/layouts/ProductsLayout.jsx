import { NavLink, Outlet } from "react-router-dom";
import { PRODUCTS } from "../../data";

export default function ProductsLayout() {
  return (
    <div className="px-4 pt-10 flex gap-10">
      {/* SideBar */}
      <div className="bg-blue-400 w-75 p-3">
        <h3 className="text-xl text-amber-300">Products</h3>
        <div className="flex flex-col gap-4 mt-2">
          {PRODUCTS.map((product) => (
            <NavLink
              to={`/products/product/${product.id}`}
              className={({ isActive }) =>
                isActive
                  ? "flex items-center gap-2 cursor-pointer bg-red-200"
                  : ""
              }
            >
              <span className="font-bold">{product.name}</span>
              <span className=" text-white p-1">{product.category}</span>
            </NavLink>
          ))}
        </div>
      </div>
      {/* Content */}
      <div className="">
        <Outlet />
      </div>
    </div>
  );
}
