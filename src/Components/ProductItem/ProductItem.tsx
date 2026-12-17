import "./ProductItem.css";


interface IProductItemProps {
  id: number;
  isSelected: boolean;
  name: string;

  onToggle(id: number): void;
}


function ProductItem({id, name, isSelected, onToggle  }: IProductItemProps) {
    return (
        <li className="product_item">
            <label className= "product_item__label">
                <input type ="checkbox"
                       checked={isSelected}
                       onChange={() => onToggle(id)}
                       className ="product_item__input"  />
                <span> {name}</span>
            </label>


        </li>
    )
}








export default ProductItem;