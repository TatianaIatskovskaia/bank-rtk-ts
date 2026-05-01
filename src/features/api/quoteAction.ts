// import {fulfilled, pending, rejected} from "../quote/quoteSlice.ts";
// import type {AppDispatch} from "../../app/store.ts";
// import {createAsyncThunk} from "@reduxjs/toolkit";

import {createAsyncThunk} from "@reduxjs/toolkit";

export const fetchQuote = createAsyncThunk(
    'quote/fetch',
    async () => {
        const response = await fetch('https://api.gameofthronesquotes.xyz/v1/random');
        const data = await response.json();
        return data.sentence;
    }
)

// export const fetchQuote = () => {
//   return (dispatch: AppDispatch) => {
//     dispatch(pending())
//     fetch('https://api.gameofthronesquotes.xyz/v1/random')
//         .then(response => response.json())
//         .then(data => dispatch(fulfilled(data.sentence)))
//         .catch(error => {
//           console.error(error)
//           dispatch(rejected())
//         })
//   }
// };