import "./ShoppingItems.css";

interface IProductItemProps {
    name: string;
    price: number;
}

function ShoppingItems({name, price}: IProductItemProps) {
    return (
<li className="shopping_list-item">
    <span> {name} </span>
    <span className = "price"> {price} BYN </span>

</li>
    )
}
export default ShoppingItems