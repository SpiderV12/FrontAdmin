"use client";

import Image from "next/image";
import Login from "./Login/LognPage";
import { store, persistor } from "../SateRedux/Store";
import { PersistGate } from "redux-persist/integration/react";
import { Provider } from "react-redux";

export default function Home() {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <Login></Login>
      </PersistGate>
    </Provider>
  );
}
