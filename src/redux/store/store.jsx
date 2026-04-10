import { combineReducers, configureStore } from "@reduxjs/toolkit";
import servicesReducer from "../slices/servicesSlice";
import recordsReducer from "../slices/recordSlice";
import adminReducer from "../slices/adminSlice";
import reviewsReducer from "../slices/reviewsSlice";
import newsReducer from "../slices/newsSlice";
import doctorsReducer from "../slices/doctorsSlice";
import umkReducer from "../slices/umkSlice";

const reducer = combineReducers({
    servicesReducer,
    recordsReducer,
    reviewsReducer,
    newsReducer,
    adminReducer,
    doctorsReducer,
    umkReducer,
})
export const store = configureStore({
    reducer
})