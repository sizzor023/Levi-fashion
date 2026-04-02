import Link from 'next/link';
import Image from 'next/image';
import './Home.css';
import { mockProducts } from '@/lib/mockData';

export default function Home() {
  const featuredProducts = mockProducts.slice(0, 3);

  return (
    <div className="home-page animate-fade-in">
      <section className="hero">
        <div className="hero-content container">
          <h1 className="hero-title">Redefine Your Style</h1>
          <p className="hero-subtitle">
            Premium clothing curated for the modern, dynamic adult. 
            Discover the latest trends tailored exclusively for you.
          </p>
          <Link href="/products" className="btn-primary hero-btn">
            Shop the Collection
          </Link>
        </div>
      </section>

      <section className="featured-section container">
        <h2 className="section-title">New Arrivals</h2>
        <div className="product-grid">
          {featuredProducts.map((product) => (
            <div key={product.id} className="product-card">
              <div className="product-img-wrapper">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="product-img" 
                />
              </div>
              <div className="product-info">
                <h3 className="product-name">{product.name}</h3>
                <p className="product-category">{product.category}</p>
                <div className="product-bottom">
                  <span className="product-price">${product.price.toFixed(2)}</span>
                  <Link href={`/products/${product.id}`} className="view-btn">
                    View &rarr;
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
      
      <section className="about-preview container">
         <div className="about-text">
            <h2>Why Levi Fashions?</h2>
            <p>We believe in high-quality, accessible fashion that speaks to the vibrant and active lifestyle of individuals between 18 and 40. From urban streetwear to classic business-casual, we have something to match your unique persona.</p>
            <Link href="/about" className="btn-primary-outline">Learn More About Us</Link>
         </div>
      </section>
    </div>
  );
}
