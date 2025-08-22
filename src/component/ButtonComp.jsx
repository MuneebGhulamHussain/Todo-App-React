import React from 'react'
import styles from "./ButtonComp.module.css"
const ButtonComp = ({title="button",style,onclick}) => {
  return (
    <>
        <button onClick={onclick} className={styles.btn1 }   style={{...style}}   >{title}</button>
    </>
  )
}

export default ButtonComp