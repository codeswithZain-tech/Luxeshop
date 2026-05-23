import React from 'react'
import styles from './Navbar.module.css'

export default function Navbar({ cartCount }) {
  return (
    <nav className={styles.nav}>
      <div className={styles.logo}>Luxe<span>Shop</span></div>
      <ul className={styles.links}>
        <li><a href="#">Home</a></li>
        <li><a href="#">Shop</a></li>
        <li><a href="#">Brands</a></li>
        <li><a href="#">Sale</a></li>
      </ul>
      <div className={styles.right}>
        <i className="ri-search-line"></i>
        <i className="ri-user-line"></i>
        <button className={styles.cartBtn}>
          <i className="ri-shopping-cart-line"></i> Cart
          <span className={styles.badge}>{cartCount}</span>
        </button>
      </div>
    </nav>
  )
}
