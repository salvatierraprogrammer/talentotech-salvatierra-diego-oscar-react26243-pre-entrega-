import { createContext, useContext, useState } from "react";

// 1. Creación del Contexto
export const CartContext = createContext();

// 2. Custom Hook (Consumer)
export const useCart = () => {
    const context = useContext(CartContext); // Corregido: se quitó 'export' de adentro
    if (!context) {
        throw new Error('useCart debe ser usado dentro de un CartProvider'); // Corregido: 'throw' mal escrito
    }
    return context; // Importante: hay que retornar el contexto
};

// 3. Proveedor (Provider)
export const CartProvider = ({ children }) => { // Corregido: faltaba el '>' en la Arrow Function '=>'
    const [cart, setCart] = useState([]);

    const addToCart = (product, quantity) => {
        const itemInCart = cart.find(item => item.id === product.id);
        
        if (itemInCart) {
            const updatedCart = cart.map(item =>
                item.id === product.id
                    ? { ...item, quantity: item.quantity + quantity }
                    : item
            );
            setCart(updatedCart);
        } else {
            setCart(prevCart => [...prevCart, { ...product, quantity }]);
        }
    };
    const clearCart =()=>{
        setCart([]);
    }
    const getCartQuantity = () => {
        return cart.reduce(
            (toal, item) => total.quantity,
            0
        );
    };
    const getCartTotal = () =>{
        return cart.reduce(
            (total, item) =>
                    total + item.precio * item.quantiy,
            0
        );
    };
    const getCantidadActual = (productId) => {
        const item = cart.find(item => item.id === productId);
        return item ? item.quantity : 0;
    };
    const removeItem = (productId) => {
    const updatedCart = cart.filter(
        item => item.id !== productId
        );
        setCart(updatedCart);
    };
      const isInCart = (productId) => {
      return cart.some(item => item.id === productId);
};

    // Faltaba retornar el Provider envolviendo a los children y pasando el value
    return (
        <CartContext.Provider value={{ cart, addToCart, getCantidadActual ,clearCart, getCartQuantity, getCartTotal, removeItem, isInCart  }}>
            {children}
        </CartContext.Provider>
    );
};
