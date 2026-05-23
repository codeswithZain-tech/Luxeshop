import React from 'react'
import styles from './Hero.module.css'

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.text}>
        <h1>Shop The <span>Future</span><br/>of Fashion</h1>
        <p>Discover premium products curated for the modern lifestyle. Free shipping on orders above Rs. 3,000.</p>
        <div className={styles.btns}>
          <button className={styles.btnPrimary}>Shop Now</button>
          <button className={styles.btnOutline}>View Lookbook</button>
        </div>
        <div className={styles.stats}>
          <div><span>50K+</span><span>Happy Customers</span></div>
          <div><span>5000+</span><span>Products</span></div>
          <div><span>4.9★</span><span>Rating</span></div>
        </div>
      </div>
      <div className={styles.cards}>
        <div className={styles.card}>
          <span>👜</span><p>Designer Bag</p><div>Rs. 12,500</div>
        </div>
        <div className={styles.card} style={{marginTop:'2rem'}}>
          <span>⌚</span><p>Smart Watch</p><div>Rs. 8,999</div>
        </div>
      </div>
    </section>
  )
}
