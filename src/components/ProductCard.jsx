import React, { useState } from 'react'
import styles from './ProductCard.module.css'

export default function ProductCard({ product, onAddToCart }) {
  const [wishlisted, setWishlisted] = useState(false)
  const [added, setAdded] = useState(false)

  function handleAdd() {
    onAddToCart()
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }

  return (
    <div className={styles.card}>
      <div className={styles.imgBox} style={{background: product.bg}}>
        <span className={styles.emoji}>{product.emoji}</span>
        {product.tag && (
          <div className={`${styles.tag} ${product.tag === 'Sale' ? styles.sale : ''}`}>
            {product.tag}
          </div>
        )}
        <button
          className={`${styles.wishBtn} ${wishlisted ? styles.active : ''}`}
          onClick={() => setWishlisted(!wishlisted)}
        >
          <i className={`ri-heart-${wishlisted ? 'fill' : 'line'}`}></i>
        </button>
      </div>
      <div className={styles.info}>
        <div className={styles.name}>{product.name}</div>
        <div className={styles.brand}>{product.brand}</div>
        <div className={styles.footer}>
          <div>
            <span className={styles.price}>Rs. {product.price.toLocaleString()}</span>
            {product.oldPrice && (
              <span className={styles.oldPrice}>Rs. {product.oldPrice.toLocaleString()}</span>
            )}
          </div>
          <div className={styles.stars}>
            {Array(product.stars).fill(0).map((_,i) => (
              <i key={i} className="ri-star-fill"></i>
            ))}
          </div>
        </div>
        <button
          className={`${styles.addCart} ${added ? styles.added : ''}`}
          onClick={handleAdd}
        >
          {added
            ? <><i className="ri-check-line"></i> Added!</>
            : <><i className="ri-shopping-cart-add-line"></i> Add to Cart</>
          }
        </button>
      </div>
    </div>
  )
}
