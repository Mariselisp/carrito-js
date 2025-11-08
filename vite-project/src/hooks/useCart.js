import { useState, useEffect, useMemo } from "react"
import { db } from "../data/db"

export const useCart = () => {

     function initialCart() {
        const localStorageCart = localStorage.getItem('cart')
        return localStorageCart? JSON.parse(localStorageCart):[]
      }
      const[data]= useState(db)
      const[cart, setCart]=useState(initialCart)
    
      const MAX_ITEMS = 5
      const MIN_ITEMS = 1
    
      useEffect(()=>{
        localStorage.setItem('cart', JSON.stringify(cart))
      },[cart])
    
      function addToCart(item){
    
        const itenExist = cart.findIndex((guitar)=> guitar.id === item.id)
      // console.log(itenExist)
        if(itenExist === -1){
          item.quantity = 1
          setCart([...cart, item])
          //console.log("agregalo")
        }else if(cart[itenExist].quantity < 5){
          const updateCart = [...cart]
          updateCart[itenExist].quantity++
          
          setCart(updateCart)
          console.log("entro")
          console.log(itenExist)
        }
        
      }
    
      function deleteCart(){
        setCart([])
      }
    
      function deleteproduct(guitar){
      
      setCart(prevCart => prevCart.filter(item => item.id !== guitar.id))
      }
    
      function increaseQuantity(guitar){
        const updateCart = cart.map(item=> {
          if(item.id === guitar.id && item.quantity < MAX_ITEMS){
            return{
              ...item,
              quantity: item.quantity + 1
            }
          }
            return item
        })
      setCart(updateCart)
      }
    
      function decreaseQuantity(guitar){
        const updateCart = cart.map(item=> {
          if(item.id === guitar.id && item.quantity > MIN_ITEMS ){
            return{
              ...item,
              quantity: item.quantity - 1
            }
          }
            return item
        })
      setCart(updateCart)
      }

      const isEmpty = useMemo(() => cart.length === 0, [cart] )
      const cartTotal = useMemo(() =>cart.reduce((total, item) =>total +(item.quantity * item.price), 0), [cart])


    return{
        data,
        cart,
        addToCart,
        deleteCart,
        deleteproduct,
        increaseQuantity,
        decreaseQuantity,
        isEmpty,
        cartTotal
    }
}