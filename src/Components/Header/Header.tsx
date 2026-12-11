import "./Header.css";


function Header() {
    return (

        <div className="header">

            <a href="#" className="logo">Купи.BY</a>
            <div className="header-link">
                <a className="header__items" href="/">Главная</a>
                <a className="header__items" href="/">Контакты</a>
                <a className="header__items" href="/">О нас</a>
                <a className="header__items active" href="/">Корзина</a>
            </div>

            <button className="btn">Заказать</button>
        </div>
    )
}
export default Header;