import { createSlice, current } from "@reduxjs/toolkit";

const cartSlice = createSlice({
    name: "cart",
    initialState: {
        items: [],
    },
    reducers: {
        addItem: (state, action) => {
            // mutating the state here
            state.items.push(action.payload);
        },
        removeItem: (state) => {
            state.items.pop();
        },
        clearCart: (state) => {
            // This log doesn't work inside 'redux reducer function', to debug use 'current function' inside log and then pass the variable
            // console.log(state.items);
            // console.log(state);
            
            // Below these works fine - for debugging
            // console.log(current(state));
            // console.log(current(state.items));
            state.items.length = 0;  // state.items = []
            // state = [];  This doesn't work, as it creates another local copy of 'state' variable inside the reducer function and doesn't update the original state of our cartSlice

            // RTK - either mutate the existing state or return a new state
            // return {items: []};  This new object will be replaced inside the original state = {items: ["pizza", "burger"]}
        }
    }
});

export const {addItem, removeItem, clearCart} = cartSlice.actions;
export default cartSlice.reducer;