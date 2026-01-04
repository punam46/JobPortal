// store.js
import { configureStore,combineReducers } from "@reduxjs/toolkit";
import authSlice from "./authSlice";
import jobSlice from "./jobSlice";
import companySlice from "./companySlice"

import { persistReducer, persistStore } from "redux-persist";
import storage from "redux-persist/lib/storage";
import { version } from "react";
const rootReducer = combineReducers({
  auth: authSlice,
  job: jobSlice,
  company:companySlice
});


// Persist config
const persistConfig = {
  key: "root",
  version:1,
  storage,
};

// Create persisted reducer
const persistedReducer = persistReducer(persistConfig, rootReducer);

// Configure store with persisted reducer
const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false, // Needed for redux-persist
    }),
});

// Create persistor
const persistor = persistStore(store);

export { persistor, store };

