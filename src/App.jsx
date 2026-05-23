import React, { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ProductCard from './components/ProductCard'
import PromoBanner from './components/PromoBanner'
import { featuredProducts, newArrivals, categories } from './data/products'
import styles from './App.module.css'

export default function App() {
  const [cartCount, setCartCount] = useState(0)
  const [activeCategory, setActiveCategory] = useState('All')

  return (
    <div>
      <Navbar cartCount={cartCount} />
      <Hero />

      {/* Categories */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Browse Categories</h2>
        <div className={styles.cats}>
          {categories.map(cat => (
            <button
              key={cat.label}
              className={`${styles.catChip} ${activeCategory === cat.label ? styles.active : ''}`}
              onClick={() => setActiveCategory(cat.label)}
            >
              <i className={cat.icon}></i> {cat.label}
            </button>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className={styles.section} style={{paddingTop:0}}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Featured Products</h2>
          <button className={styles.seeAll}>See All →</button>
        </div>
        <div className={styles.grid}>
          {featuredProducts.map(p => (
            <ProductCard
              key={p.id}
              product={p}
              onAddToCart={() => setCartCount(c => c + 1)}
            />
          ))}
        </div>
      </section>

      <PromoBanner />

      {/* New Arrivals */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>New Arrivals</h2>
          <button className={styles.seeAll}>See All →</button>
        </div>
        <div className={styles.grid}>
          {newArrivals.map(p => (
            <ProductCard
              key={p.id}
              product={p}
              onAddToCart={() => setCartCount(c => c + 1)}
            />
          ))}
        </div>
      </section>

      <footer className={styles.footer}>
        Built with ❤️ by <span>LuxeShop</span> — Premium Shopping Experience
      </footer>
    </div>
  )
}
