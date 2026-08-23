import { ADD_CAKE, SELL_CAKE } from "./CakeActionTypes"

const initialState = {
    cakesQuantity: 1
}

const cakeReducer = (state = initialState, action) => {
    switch (action.type) {
        case SELL_CAKE: return {
            ...state,
            cakesQuantity: state.cakesQuantity > 0 ? state.cakesQuantity - 1 : state.cakesQuantity
        }

        case ADD_CAKE: return {
            ...state,
            cakesQuantity: state.cakesQuantity + 1
        }
    }

    return state;
}

export default cakeReducer;