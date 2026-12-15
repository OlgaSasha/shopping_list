import "./ProductItem.css";


interface IProductItemProps {
    name: string;
}


function ProductItem({ name }: IProductItemProps) {
    return (
        <li className="product_item">
            {name}
        </li>
    )
}








export default ProductItem;