import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
type FavlistItem = {
  productID: string | null;
  productName: string;
  productPrice: string;
  productPhoto: string;
};
const initialStateFav: FavlistItem[] = [];
const userFavl = createSlice({
  name: "userFavriot",
  initialState: initialStateFav,
  reducers: {
    injectonFav(state, action: PayloadAction<FavlistItem[]>) {
      return action.payload;
    },
  },
});
export const { injectonFav } = userFavl.actions;
export default userFavl.reducer;
