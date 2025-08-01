import { configureStore } from "@reduxjs/toolkit";
import productReducer from "../state-slice/product-slice"
import { settingsSlice } from "../state-slice/settings-slice";

export default configureStore({
    reducer:{
        settings:settingsSlice,
        product:productReducer
    }
})