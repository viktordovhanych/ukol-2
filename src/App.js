import React, {useState} from "react";
import {BrowserRouter, Routes, Route, Link, Navigate} from "react-router-dom";

function Produkty({products, addToCart}) {
    return (
        <div>
            <h2>Produkty</h2>
            {products.map((p) => (
                <div key={p.id} style={{border: "1px solid #ccc", padding: 10, marginBottom: 10}}>
                    <div><b>{p.name}</b></div>
                    <div>Cena: {p.price} Kč</div>
                    <button onClick={() => addToCart(p)}>Přidat do košíku</button>
                </div>
            ))}
        </div>
    );
}

function Kosik({cart, removeFromCart}) {
    return (
        <div>
            <h2>Košík</h2>
            {cart.length === 0 ? (
                <p>Košík je prázdný.</p>
            ) : (
                cart.map((item) => (
                    <div key={item.id} style={{border: "1px solid #ccc", padding: 10, marginBottom: 10}}>
                        <div><b>{item.name}</b></div>
                        <div>Množství: {item.qty}</div>
                        <button onClick={() => removeFromCart(item.id)}>Odebrat</button>
                    </div>
                ))
            )}
        </div>
    );
}

export default function App() {
    const [products] = useState([
        {id: 1, name: "Tričko", price: 676},
        {id: 2, name: "Mikina", price: 666},
        {id: 3, name: "Kratasy", price: 777},
    ]);

    const [cart, setCart] = useState([]);

    function addToCart(product) {
        setCart((prev) => {
            const found = prev.find((x) => x.id === product.id);
            if (found) {
                return prev.map((x) => (x.id === product.id ? {...x, qty: x.qty + 1} : x));
            }
            return [...prev, {...product, qty: 1}];
        });
    }

    function removeFromCart(productId) {
        setCart((prev) => {
            const found = prev.find((x) => x.id === productId);
            if (!found) return prev;

            if (found.qty === 1) {
                return prev.filter((x) => x.id !== productId);
            }
            return prev.map((x) => (x.id === productId ? {...x, qty: x.qty - 1} : x));
        });
    }

    return (
        <BrowserRouter>
            <div style={{padding: 20}}>
                <h1>shop</h1>

                <nav style={{display: "flex", gap: 10, marginBottom: 20}}>
                    <Link to="/produkty">Produkty</Link>
                    <Link to="/kosik">Košík ({cart.reduce((s, x) => s + x.qty, 0)})</Link>
                </nav>

                <Routes>
                    <Route
                        path="/produkty"
                        element={<Produkty products={products} addToCart={addToCart}/>}
                    />
                    <Route
                        path="/kosik"
                        element={<Kosik cart={cart} removeFromCart={removeFromCart}/>}
                    />

                    <Route path="/" element={<Navigate to="/produkty" replace/>}/>
                    <Route path="*" element={<Navigate to="/produkty" replace/>}/>
                </Routes>
            </div>
        </BrowserRouter>
    );
}
