import "./ProductItem.css";


interface IProductItemProps {
    name: string;
}


function ProductItem({ name }: IProductItemProps) {
    return (
        <li className="product_item">
            <label className= "product_item__label">
                <input type ="checkbox" className ="product_item__input"  />
                <span> {name}</span>
            </label>


        </li>
    )
}








export default ProductItem;