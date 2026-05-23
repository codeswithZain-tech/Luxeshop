import React from 'react'
import styles from './PromoBanner.module.css'

export default function PromoBanner() {
  return (
    <div className={styles.banner}>
      <div>
        <h2>Summer Sale is Live! 🔥</h2>
        <p>Limited time offer on top brands. Don't miss out!</p>
        <button className={styles.btn}>Grab the Deal</button>
      </div>
      <div className={styles.right}>
        <div className={styles.discount}>40%</div>
        <span>OFF Everything</span>
      </div>
    </div>
  )
}
