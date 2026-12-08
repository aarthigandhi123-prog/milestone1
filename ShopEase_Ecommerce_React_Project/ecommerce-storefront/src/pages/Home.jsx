import { useEffect, useMemo, useState } from "react";
import ProductCard from "../components/ProductCard";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

const API = "https://fakestoreapi.com";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("default");

  async function fetchProducts() {
    try {
      setLoading(true);
      setError("");
      const [productResponse, categoryResponse] = await Promise.all([
        fetch(`${API}/products`),
        fetch(`${API}/products/categories`)
      ]);
      if (!productResponse.ok || !categoryResponse.ok) {
        throw new Error("Unable to load products. Please try again.");
      }
      const productData = await productResponse.json();
      const categoryData = await categoryResponse.json();
      setProducts(productData);
      setCategories(categoryData);
    } catch (err) {
      setError(err.message || "Could not connect to the store.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchProducts();
  }, []);

  const visibleProducts = useMemo(() => {
    let result = products.filter(product =>
      product.title.toLowerCase().includes(search.toLowerCase())
    );
    if (category !== "all") {
      result = result.filter(product => product.category === category);
    }
    if (sort === "low") result = [...result].sort((a, b) => a.price - b.price);
    if (sort === "high") result = [...result].sort((a, b) => b.price - a.price);
    return result;
  }, [products, search, category, sort]);

  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} onRetry={fetchProducts} />;

  return (
    <section>
      <div className="hero">
        <div>
          <p className="eyebrow">WELCOME TO SHOPEASE</p>
          <h1>Find something <span>you’ll love.</span></h1>
          <p>Explore everyday essentials, trending styles and more.</p>
        </div>
        <div className="hero-icon" aria-hidden="true">🛍️</div>
      </div>

      <div className="section-heading">
        <div>
          <p className="eyebrow">OUR COLLECTION</p>
          <h2>Explore products</h2>
        </div>
        <span className="result-count">{visibleProducts.length} products</span>
      </div>

      <div className="toolbar">
        <label className="search-box">
          <span aria-hidden="true">⌕</span>
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search products..." aria-label="Search products" />
        </label>
        <select value={category} onChange={e => setCategory(e.target.value)} aria-label="Filter by category">
          <option value="all">All categories</option>
          {categories.map(item => <option key={item} value={item}>{item}</option>)}
        </select>
        <select value={sort} onChange={e => setSort(e.target.value)} aria-label="Sort products">
          <option value="default">Sort: Recommended</option>
          <option value="low">Price: Low to high</option>
          <option value="high">Price: High to low</option>
        </select>
      </div>

      {visibleProducts.length ? (
        <div className="product-grid">
          {visibleProducts.map(product => <ProductCard key={product.id} product={product} />)}
        </div>
      ) : (
        <div className="empty-state"><div>🔎</div><h3>No products found</h3><p>Try another search or category.</p></div>
      )}
    </section>
  );
}
