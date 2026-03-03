import { configureStore, combineReducers } from '@reduxjs/toolkit';
import { 
  persistStore, 
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from 'redux-persist';
import storage from 'redux-persist/lib/storage';
import authReducer from './reduxSlices/auth/authSlice';
import biodataReducer from './reduxSlices/biodata/biodataSlice';

const rootReducer = combineReducers({
  auth: authReducer,
  biodata: biodataReducer,
});

const persistConfig = {
  key: 'root',
  version: 1,
  storage,
  whitelist: ['biodata'], // Only biodata will be saved to localStorage
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(store);