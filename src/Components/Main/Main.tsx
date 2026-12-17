import "./Main.css";
import ProductItem from "../ProductItem/ProductItem.tsx";
import ShoppingItems from "../ShoppingItems/ShoppingItems.tsx"
import {useState} from "react";


function Main() {
  const products = [
    {id: 1, name: "Молоко", price: 2},
    {id: 2, name: "Масло", price: 4},
    {id: 3, name: "Сахар", price: 5},
    {id: 4, name: "Чай", price: 5},
    {id: 5, name: "Колбаса", price: 15},
    {id: 6, name: "Мука", price: 3},
    {id: 7, name: "Лимонад", price: 4},
    {id: 8, name: "Кофе", price: 17},
    {id: 9, name: "Огурцы", price: 6},
    {id: 10, name: "Томаты", price: 8},
    {id: 11, name: "Мёд", price: 10},

  ];

  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [cart, setCart] = useState<number[]>([]);
  const [cartSelectedId, setCartSelectedId] = useState<number[]>([]);

  const toggleCartItem = (id: number) => {
    if (cartSelectedId.includes(id)) {
      setCartSelectedId(cartSelectedId.filter(item => item !== id));
    } else {
      setCartSelectedId([...cartSelectedId, id]);
    }
  };

  const toggleProduct = (id: number) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter(selectedId => selectedId !== id));
      setCart(cart.filter(cartId => cartId !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
      setCart([...cart, id]);
    }
  };
  const toggleAll = () => {
    if (selectedIds.length === products.length) {

      setSelectedIds([]);
      setCart([]);
    } else {
      setSelectedIds(products.map(p => p.id));
      setCart(products.map(p => p.id));

    }

  }
  const orderAll = () => {
    if (cart.length === 0) {
      alert("Корзина пуста")
      return;
    }
    setCartSelectedId([...cart]);
    const orderedProducts = products.filter(p => cart.includes(p.id));
    const names = orderedProducts.map(p => p.name).join(", ");
    setTimeout(() => {
      alert(`Товар готов к заказу: ${names}`);
      setCart([]);
      setSelectedIds([]);
      setCartSelectedId([]);
    }, 1000);
  };

    return (
      <div className="main">
        <div className="main_block">

          <h2 className="title">Список покупок</h2>
          <div className="choose_btn-box">
            <button className="choose_btn" onClick={orderAll}>Отметить все товары</button>
          </div>
          <ul className="main_list">
            {cart.map(id => {
              const product = products.find(p => p.id === id);
              if (!product) return null;

              return <ProductItem
                key={product.id}
                id={product.id}
                name={product.name}
                isSelected={cartSelectedId.includes(product.id)}
                onToggle={toggleCartItem}
              />;
            })}

          </ul>
        </div>
        <div className="shopping_items">
          <h3 className="shopping_title">Товар в наличии</h3>
          <div className="choose_btn-box">
            <button className="choose_btn" onClick={toggleAll}>Выбрать все</button>
          </div>
          <ul className="shopping_list">
            {products.map(product => (
              <ShoppingItems
                key={product.id}
                id={product.id}
                name={product.name}
                price={product.price}
                isSelected={selectedIds.includes(product.id)}
                onToggle={toggleProduct}
              />


            ))}

          </ul>
        </div>

      </div>

    )
  }

export default Main;