import "./Header.css";
import shopping_cart from "../../assets/shopping_cart.svg"


function Header() {
    return (

        <div className="header">

            <a href="#" className="logo">Купи.BY</a>
            <div className="header-link">
                <a className="header__items" href="/">Главная</a>
                <a className="header__items" href="/">Контакты</a>
                <a className="header__items" href="/">О нас</a>
                <a className="header__items active" href="/">Корзина</a>
                <img src={shopping_cart} alt="Корзина" className="header_cart" />
            </div>
            <div className="header_btn">
                <button className="btn_cart" onClick={() => alert("Личный кабинет в разработке)))")}>Личный кабинет</button>
                <button className="btn">Заказать</button>
            </div>

        </div>
    )
}
export default Header;