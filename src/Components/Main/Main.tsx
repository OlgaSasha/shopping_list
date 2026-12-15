import "./Main.css";
import ProductItem from "../ProductItem/ProductItem.tsx";


function Main (){
    return(
        <div className="main">
            <div className="main_block">
                <h2 className="title">Список покупок</h2>
                <ul className="main_list">
                   <ProductItem name = "Хлеб" />
                    <ProductItem name = "Соль" />
                    <ProductItem name = "Вода" />
                    <ProductItem name = "Пирожок" />
                </ul>
            </div>

        </div>

    )
}
export default Main;