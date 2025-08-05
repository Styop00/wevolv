import {combineReducers, configureStore} from "@reduxjs/toolkit";
import {modalSlice} from "@/store/slices/modalSlice";

const appReducer = combineReducers({
    [modalSlice.name]: modalSlice.reducer,
});

const rootReducer = (state, action) => {
    return appReducer(state, action)
}

export const store = configureStore({
    reducer: rootReducer,
})
