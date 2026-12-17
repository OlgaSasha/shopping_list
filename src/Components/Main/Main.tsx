import "./Main.css";
import ProductItem from "../ProductItem/ProductItem.tsx";
import ShoppingItems from "../ShoppingItems/ShoppingItems.tsx"


function Main (){
    return(
        <div className="main">
            <div className="main_block">
                <h2 className="title">Список покупок</h2>
                <ul className="main_list">
                    <div className = "choose_btn-box">
                        <button className=" choose_btn">Выбрать все</button>
                    </div>

                   <ProductItem name = "Кофе" />
                    <ProductItem name = "Сахар" />
                    <ProductItem name = "Молоко" />
                    <ProductItem name = "Специи" />
                </ul>
            </div>
            <div className = "shopping_items">
                <h3 className = "shopping_title">Товар в наличии</h3>
                <ul className="shopping_list">
                    <ShoppingItems name = "Молоко" price = {3}/>
                    <ShoppingItems name = "Масло" price = {4}/>
                    <ShoppingItems name = "Сахар" price = {6}/>
                    <ShoppingItems name = "Чай" price = {7}/>
                    <ShoppingItems name = "Колбаса" price = {13}/>
                    <ShoppingItems name = "Мука" price = {3}/>
                    <ShoppingItems name = "Лимонад" price = {5}/>
                    <ShoppingItems name = "Кофе" price = {18}/>
                    <ShoppingItems name = "Огурцы" price = {4}/>
                    <ShoppingItems name = "Томаты" price = {6}/>
                    <ShoppingItems name = "Мёд" price = {10}/>
                    <ShoppingItems name = "Специи" price = {4}/>
                </ul>
            </div>

        </div>

    )
}
export default Main;