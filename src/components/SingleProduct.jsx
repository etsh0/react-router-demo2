import { useParams } from "react-router-dom";
import { PRODUCTS } from "../../data";

export default function SingleProduct() {
  const { id } = useParams();
  const product = PRODUCTS.find((p) => p.id === Number(id));
  return (
    <div className="">
      <div className="card w-96 bg-base-100 card-xs shadow-sm">
        <div className="card-body">
          <h2 className="card-title">{product.name}</h2>
          <p>{product.category}</p>
          <span>{product.price}</span>
          <div className="justify-end card-actions">
            <button className="btn btn-primary">Buy Now</button>
          </div>
        </div>
      </div>
    </div>
  );
}
