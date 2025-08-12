import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
type WishlistItem = {
  productID: string | null;
  productName: string;
  productPrice: string;
  productPhoto: string;
};
const initialStateWishlst: WishlistItem[] = [];
const userWishlst = createSlice({
  name: "userWishlst",
  initialState: initialStateWishlst,
  reducers: {
    injectonWishlst(state, action: PayloadAction<WishlistItem[]>) {
      return action.payload;
    },
  },
});
export const { injectonWishlst } = userWishlst.actions;
export default userWishlst.reducer;
