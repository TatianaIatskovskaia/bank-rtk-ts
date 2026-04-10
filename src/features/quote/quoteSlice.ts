import {createSlice} from "@reduxjs/toolkit";
import {fetchQuote} from "../api/quoteAction.ts";

const quoteSlice = createSlice({
    name: 'quote',
    initialState: 'Winter is coming...',
    reducers: {
        // pending: () => 'Loading...',
        // fulfilled: (_state, action) => action.payload,
        // rejected: () => 'Error-fetching quote'
    },
    extraReducers: builder => {
        builder
            .addCase(fetchQuote.pending, () => 'Loading...')
            .addCase(fetchQuote.fulfilled, (_state, action) => action.payload)
            .addCase(fetchQuote.rejected, () => 'Error fetching quote')
    }
})

// export const {pending, fulfilled, rejected} = quoteSlice.actions
export default quoteSlice.reducer