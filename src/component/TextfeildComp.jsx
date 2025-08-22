import React from 'react'

const TextfeildComp = ({type="text",placeholder,onchange,value,style}) => {
  return <input type={type} placeholder={placeholder}  onChange={onchange} value={value} style={{...style}}/>
  
}

export default TextfeildComp