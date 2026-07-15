import {createSlice, createAsyncThunk} from "@reduxjs/toolkit";
import * as api from "../api.js";
import {toast} from "react-toastify";
import { getCache, setCache, queuePost } from "../../db.js";

// -------------------------faq---------------------

export const getFaqData = createAsyncThunk(
    "/home/getFaqData",
    async (formData, { dispatch, rejectWithValue }) => {
      try {
        const cached = await getCache("faqs");
        if (cached) {
          dispatch(homeSlice.actions.setFaqDataFromCache(cached));
        }
        const response = await api.getFaqData(formData);
        await setCache("faqs", response.data);
        const fresh = await getCache("faqs");
        if (fresh) {
          dispatch(homeSlice.actions.setFaqDataFromCache(fresh));
        }
        return fresh || response.data;
      } catch (error) {
        console.warn("[API Sync] Failed to sync faqs data, keeping local cache:", error);
        return rejectWithValue(
          error.response?.data || { message: error.message },
        );
      }
    },
  );

export const getContactScreenData = createAsyncThunk(
    "/home/getContactScreenData",
    async (formData, { dispatch, rejectWithValue }) => {
      try {
        const cached = await getCache("contact");
        if (cached) {
          dispatch(homeSlice.actions.setContactScreenDataFromCache(cached));
        }
        const response = await api.getContactScreenData(formData);
        await setCache("contact", response.data);
        const fresh = await getCache("contact");
        if (fresh) {
          dispatch(homeSlice.actions.setContactScreenDataFromCache(fresh));
        }
        return fresh || response.data;
      } catch (error) {
        console.warn("[API Sync] Failed to sync contact data, keeping local cache:", error);
        return rejectWithValue(
          error.response?.data || { message: error.message },
        );
      }
    },
  );

export const postContactScreenData = createAsyncThunk(
    "/home/postContactScreenData",
    async (formData, { rejectWithValue }) => {
      try {
        // If device is offline, queue immediately
        if (!navigator.onLine) {
          console.warn("[Network Sync] Browser is offline. Storing form submission locally.");
          await queuePost("/contact/submit", formData);
          return { success: true, message: "You are offline. Your inquiry has been saved and will be sent automatically when connection is restored.", offlineQueued: true };
        }

        const response = await api.postContactScreenData(formData);
        return response.data;
      } catch (error) {
        // Queue request if server is down or unreachable (network error)
        const isNetworkError = !error.response && (error.code === 'ERR_NETWORK' || error.message === 'Network Error');
        if (isNetworkError) {
          console.warn("[Network Sync] Server is unreachable. Storing form submission locally.");
          await queuePost("/contact/submit", formData);
          return { success: true, message: "Server connection failed. Your inquiry has been saved and will be sent automatically when connection is restored.", offlineQueued: true };
        }

        return rejectWithValue(
          error.response?.data || { message: error.message },
        );
      }
    },
  );

export const aboutScreenData = createAsyncThunk(
    "/home/aboutScreenData",
    async (formData, { dispatch, rejectWithValue }) => {
      try {
        const cached = await getCache("about");
        if (cached) {
          dispatch(homeSlice.actions.aboutScreenDataFromCache(cached));
        }
        const response = await api.aboutScreenData(formData);
        await setCache("about", response.data);
        const fresh = await getCache("about");
        if (fresh) {
          dispatch(homeSlice.actions.aboutScreenDataFromCache(fresh));
        }
        return fresh || response.data;
      } catch (error) {
        console.warn("[API Sync] Failed to sync about data, keeping local cache:", error);
        return rejectWithValue(
          error.response?.data || { message: error.message },
        );
      }
    },
  );

export const resourceScreenData = createAsyncThunk(
    "/home/resourceScreenData",
    async (formData, { dispatch, rejectWithValue }) => {
      try {
        const cached = await getCache("resource");
        if (cached) {
          dispatch(homeSlice.actions.resourceScreenDataFromCache(cached));
        }
        const response = await api.resourceScreenData(formData);
        await setCache("resource", response.data);
        const fresh = await getCache("resource");
        if (fresh) {
          dispatch(homeSlice.actions.resourceScreenDataFromCache(fresh));
        }
        return fresh || response.data;
      } catch (error) {
        console.warn("[API Sync] Failed to sync resource data, keeping local cache:", error);
        return rejectWithValue(
          error.response?.data || { message: error.message },
        );
      }
    },
  );

export const homeScreenData = createAsyncThunk(
    "/home/homeScreenData",
    async (formData, { dispatch, rejectWithValue }) => {
      try {
        const cached = await getCache("home");
        if (cached) {
          dispatch(homeSlice.actions.homeScreenDataFromCache(cached));
        }
        const response = await api.homeScreenData(formData);
        await setCache("home", response.data);
        const fresh = await getCache("home");
        if (fresh) {
          dispatch(homeSlice.actions.homeScreenDataFromCache(fresh));
        }
        return fresh || response.data;
      } catch (error) {
        console.warn("[API Sync] Failed to sync home data, keeping local cache:", error);
        return rejectWithValue(
          error.response?.data || { message: error.message },
        );
      }
    },
  );

  const homeSlice = createSlice({
    name: "home",
    initialState: {
      loading: false,
      error: null,
      AllFaq: [],
      contactData: [],
      resourceData: [],
      homeData: [],
      aboutData: null,
      submitLoading: false, 

    },

    reducers: {
      setFaqDataFromCache: (state, action) => {
        state.AllFaq = action.payload?.data;
        if (action.payload) state.loading = false;
      },
      setContactScreenDataFromCache: (state, action) => {
        state.contactData = action.payload?.data;
        if (action.payload) state.loading = false;
      },
      aboutScreenDataFromCache: (state, action) => {
        state.aboutData = action.payload?.data;
        if (action.payload) state.loading = false;
      },
      resourceScreenDataFromCache: (state, action) => {
        state.resourceData = action.payload?.data;
        if (action.payload) state.loading = false;
      },
      homeScreenDataFromCache: (state, action) => {
        state.homeData = action.payload?.data;
        if (action.payload) state.loading = false;
      }
    },

    extraReducers: (builder) => {
        builder

        .addCase(getFaqData.pending, (state) => {
            state.loading = true;
            state.error = null;
          })
          .addCase(getFaqData.fulfilled, (state, action) => {
            state.loading = false;
            state.error = null;
            state.AllFaq = action.payload?.data;
          })
          .addCase(getFaqData.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload?.message;
          })

          .addCase(getContactScreenData.pending, (state) => {
            state.loading = true;
            state.error = null;
          })
          .addCase(getContactScreenData.fulfilled, (state, action) => {
            state.loading = false;
            state.error = null;
            state.contactData = action.payload?.data;
          })
          .addCase(getContactScreenData.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload?.message;
          })

          .addCase(postContactScreenData.pending, (state) => {
            state.submitLoading  = true;
            state.error = null;
          })
          .addCase(postContactScreenData.fulfilled, (state, action) => {
            state.submitLoading  = false;
            state.error = null;
            toast.success(action.payload?.message || "Form submitted successfully");
          })
          .addCase(postContactScreenData.rejected, (state, action) => {
            state.submitLoading  = false;
            state.contactData = [];
            toast.error(action.payload?.message || "Submission failed");
          })

          .addCase(aboutScreenData.pending, (state) => {
            state.loading = true;
            state.error = null;
          })
          .addCase(aboutScreenData.fulfilled, (state, action) => {
            state.loading = false;
            state.error = null;
            state.aboutData = action.payload?.data;
          })
          .addCase(aboutScreenData.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload?.message;
          })

          .addCase(resourceScreenData.pending, (state) => {
            state.loading = true;
            state.error = null;
          })
          .addCase(resourceScreenData.fulfilled, (state, action) => {
            state.loading = false;
            state.error = null;
            state.resourceData = action.payload?.data;
          })
          .addCase(resourceScreenData.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload?.message;
          })

          .addCase(homeScreenData.pending, (state) => {
            state.loading = true;
            state.error = null;
          })
          .addCase(homeScreenData.fulfilled, (state, action) => {
            state.loading = false;
            state.error = null;
            state.homeData = action.payload?.data;
          })
          .addCase(homeScreenData.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload?.message;
          })
    }
  });

  export default homeSlice.reducer;