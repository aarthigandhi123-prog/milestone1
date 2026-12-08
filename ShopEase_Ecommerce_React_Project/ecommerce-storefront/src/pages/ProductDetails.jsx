import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

export default function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadProduct() {
      try {
        setLoading(true);
        setError("");
        const response = await fetch(`https://fakestoreapi.com/products/${id}`, {
          signal: controller.signal
        });
        if (!response.ok) throw new Error("Product could not be found.");
        const data = await response.json();
        setProduct(data);
      } catch (err) {
        if (err.name !== "AbortError") setError(err.message);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    loadProduct();
    return () => controller.abort();
  }, [id]);

  if (loading) return <Loader />;
  if (error || !product) return <ErrorMessage message={error || "Product not found."} />;

  return (
    <section className="details-page">
      <Link to="/" className="back-link">← Back to products</Link>
      <div className="details-layout">
        <div className="details-image"><img src={product.image} alt={product.title} /></div>
        <div className="details-info">
          <p className="category-label">{product.category}</p>
          <h1>{product.title}</h1>
          <p className="rating large-rating">★ {product.rating?.rate} <span>({product.rating?.count} reviews)</span></p>
          <p className="details-price">${product.price.toFixed(2)}</p>
          <p className="description">{product.description}</p>
          <button className="button primary" onClick={() => addToCart(product)}>Add to cart</button>
        </div>
      </div>
    </section>
  );
}
