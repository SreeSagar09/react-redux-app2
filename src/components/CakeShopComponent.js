import { useDispatch, useSelector } from "react-redux"
import { addCake, sellCake } from "../redux";

function CakeShopComponent(props) {
    const cakesQuantity = useSelector((state) => state.cakesQuantity);
    const dispatch = useDispatch();

    const sellCakeLocalFn = () => {
        dispatch(sellCake());
    }

    const addCakeLocalFn = () => {
        dispatch(addCake());
    }

    return (
        <>
            <h2>Cake Shop Component</h2>
            <p>Cakes Quantity - {cakesQuantity}</p>
            <button onClick={sellCakeLocalFn}>Sell Cake</button>
            <button onClick={addCakeLocalFn}>Add Cake</button>
        </>
    );
}

export default CakeShopComponent;