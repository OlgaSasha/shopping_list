import "./ShoppingItems.css";

interface IProductItemProps {
    name: string;
    price: number;
}

function ShoppingItems({name, price}: IProductItemProps) {
    return (

<li className="shopping_list-item">
<label className = "product_item__label">
    <input type="checkbox"/>
    <span> {name} </span>
</label>
    <div className = "price_block">
        <span className = "price"> {price} BYN </span>
    </div>




</li>
    )
}
export default ShoppingItems