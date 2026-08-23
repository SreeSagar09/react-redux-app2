import { ADD_CAKE, SELL_CAKE } from "./CakeActionTypes"

export const sellCake = () => {
    return {
        type: SELL_CAKE
    }
}

export const addCake = () => {
    return {
        type: ADD_CAKE
    }
}