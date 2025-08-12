import { configureStore } from "@reduxjs/toolkit";
import { persistStore, persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage";
import UserinfoRducer from "./slice/userinfobase";
import UserWishRudecer from "./slice/wishlstuser";
import UserrfavReducer from "./slice/Favriottema";
import { combineReducers } from "@reduxjs/toolkit";

import UserSuggRuder from "./slice/Suggestions";

const persistConfig = {
  key: "stats",
  storage,
};

const rootReducer = combineReducers({
  userinfo: UserinfoRducer,
  userWishL: UserWishRudecer,
  userFav: UserrfavReducer,
  userSugg: UserSuggRuder,
});

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        warnAfter: 1,
        ignoredActions: [
          "persist/PERSIST",
          "persist/REHYDRATE",
          "persist/PAUSE",
          "persist/FLUSH",
          "persist/PURGE",
          "persist/REGISTER",
        ],
      },
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const persistor = persistStore(store);
