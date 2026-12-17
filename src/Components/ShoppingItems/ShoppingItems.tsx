import "./ShoppingItems.css";

interface IShoppingItemsProps {
    name: string;
    price: number;
    id: number;
    isSelected: boolean;
    onToggle: (id: number) => void;

}

function ShoppingItems({name, price, id, isSelected, onToggle}: IShoppingItemsProps) {
    return (

        <li className="shopping_list-item">
            <label className="product_item__label">
                <input type="checkbox"
                       checked={isSelected}
                       onChange={() => onToggle(id)}/>
                <span> {name} </span>
            </label>
            <div className="price_block">
                <span className="price"> {price} BYN </span>
            </div>


        </li>
    )
}

export default ShoppingItems