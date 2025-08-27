import Link from "next/link";
import { categories } from "../data/categories";
import { products } from "../data/products";
import { slugify } from "../utils/slugify";

export default function Home() {
  return (
    <div className="layout">
      {/* Header */}
      <header className="header">
        <div className="container header-inner">
          <h1 className="logo">TrueVivah Store</h1>
          <nav>
            <ul className="nav-list">
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href="/about">About</Link>
              </li>
              <li>
                <Link href="/contact">Contact</Link>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="container hero-inner">
          <h2>Discover the Best for Your Little One</h2>
          <p>Shop quality baby essentials—from toys to safety gear.</p>
          <Link href="/all-products" className="btn-primary">
            Browse All
          </Link>
        </div>
      </section>

      {/* Categories Menu */}
      <section className="categories">
        <div className="container">
          {categories.map((c) => (
            <Link
              key={c.id}
              href={`/category/${slugify(c.name)}`}
              className="category-tag"
            >
              {c.name}
            </Link>
          ))}
        </div>
      </section>

      {/* Products Grid */}
      <main className="container products-section">
        <h3>Featured Products</h3>
        <div className="product-grid">
          {products.slice(0, 12).map((p) => (
            <div key={p.id} className="product-card">
              <Link href={`/product/${slugify(p.name)}`}>
                <div className="image-placeholder">Image</div>
                <h4>{p.name}</h4>
                <p className="price">₹{p.price}</p>
              </Link>
            </div>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          © {new Date().getFullYear()} TrueVivah. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
