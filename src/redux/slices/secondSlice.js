import {createSlice, createAsyncThunk} from "@reduxjs/toolkit";
import * as api from "../api.js";
import {toast} from "react-toastify";
import { getCache, setCache } from "../../db.js";

export const cmmcScreenData = createAsyncThunk(
    "/home/cmmcScreenData",
    async (formData, { dispatch, rejectWithValue }) => {
      try {
        const cached = await getCache("cmmc");
        if (cached) {
          dispatch(homeSlice.actions.setCmmcDataFromCache(cached));
        }
        const response = await api.cmmcScreenData(formData);
        await setCache("cmmc", response.data);
        const fresh = await getCache("cmmc");
        if (fresh) {
          dispatch(homeSlice.actions.setCmmcDataFromCache(fresh));
        }
        return fresh || response.data;
      } catch (error) {
        console.warn("[API Sync] Failed to sync cmmc data, keeping local cache:", error);
        return rejectWithValue(
          error.response?.data || { message: error.message },
        );
      }
    },
  );

export const industryScreenData = createAsyncThunk(
    "/home/industryScreenData",
    async (formData, { dispatch, rejectWithValue }) => {
      try {
        const cached = await getCache("industry");
        if (cached) {
          dispatch(homeSlice.actions.setIndustryDataFromCache(cached));
        }
        const response = await api.industryScreenData(formData);
        await setCache("industry", response.data);
        const fresh = await getCache("industry");
        if (fresh) {
          dispatch(homeSlice.actions.setIndustryDataFromCache(fresh));
        }
        return fresh || response.data;
      } catch (error) {
        console.warn("[API Sync] Failed to sync industry data, keeping local cache:", error);
        return rejectWithValue(
          error.response?.data || { message: error.message },
        );
      }
    },
  );

export const approachScreenData = createAsyncThunk(
    "/home/approachScreenData",
    async (formData, { dispatch, rejectWithValue }) => {
      try {
        const cached = await getCache("approach");
        if (cached) {
          dispatch(homeSlice.actions.setApproachDataFromCache(cached));
        }
        const response = await api.approachScreenData(formData);
        await setCache("approach", response.data);
        const fresh = await getCache("approach");
        if (fresh) {
          dispatch(homeSlice.actions.setApproachDataFromCache(fresh));
        }
        return fresh || response.data;
      } catch (error) {
        console.warn("[API Sync] Failed to sync approach data, keeping local cache:", error);
        return rejectWithValue(
          error.response?.data || { message: error.message },
        );
      }
    },
  );

  export const complianceScreenData = createAsyncThunk(
    "/home/complianceScreenData",
    async (formData, {dispatch, rejectWithValue}) => {
      try {
        const cached = await getCache("compliance");
        if (cached) {
          dispatch(homeSlice.actions.setComplianceDataFromCache(cached));
        }
        const response = await api.complianceScreenData(formData);
        await setCache("compliance", response.data);
        const fresh = await getCache("compliance");
        if (fresh) {
          dispatch(homeSlice.actions.setComplianceDataFromCache(fresh));
        }
        return fresh || response.data;
      } catch (error) {
        console.warn("[API Sync] Failed to sync compliance data, keeping local cache:", error);
        return rejectWithValue(
          error.response?.data || {message: error.message},
        );
      }
    },
  )

  export const getBlogDetails = createAsyncThunk(
    "/home/getBlogDetails",
    async (id, {dispatch, rejectWithValue}) => {
      try {
        const cached = await getCache(`blog_${id}`);
        if (cached) {
          dispatch(homeSlice.actions.setBlogDetailsFromCache(cached));
        }
        const response = await api.getBlogDetails(id);
        await setCache(`blog_${id}`, response.data);
        const fresh = await getCache(`blog_${id}`);
        if (fresh) {
          dispatch(homeSlice.actions.setBlogDetailsFromCache(fresh));
        }
        return fresh || response.data;
      } catch (error) {
        console.warn(`[API Sync] Failed to sync blog details for ID ${id}, keeping local cache:`, error);
        return rejectWithValue(
          error.response?.data || {message: error.message},
        );
      }
    },
  )

  export const globalFooter = createAsyncThunk(
    "/home/globalFooter",
    async (formData, {dispatch, rejectWithValue}) => {
      try{
        const cached = await getCache("footer");
        if (cached) {
          dispatch(homeSlice.actions.setFooterDataFromCache(cached));
        }
        const response = await api.globalFooter(formData);
        await setCache("footer", response.data);
        const fresh = await getCache("footer");
        if (fresh) {
          dispatch(homeSlice.actions.setFooterDataFromCache(fresh));
        }
        return fresh || response.data;
      } catch (error) {
        console.warn("[API Sync] Failed to sync footer data, keeping local cache:", error);
        return rejectWithValue(
          error.response?.data || {message: error.message},
        );
      }
    },
  )


  const homeSlice = createSlice({
    name: "home",
    initialState: {
      loading: false,
      error: null,
      cmmcData: null,
      industryData: null,
      approachData: null,
      complianceData: null,
      blogDetails: null,
      footerData: null,

    },

    reducers: {
      setCmmcDataFromCache: (state, action) => {
        state.cmmcData = action.payload?.data;
        if (action.payload) state.loading = false;
      },
      setIndustryDataFromCache: (state, action) => {
        state.industryData = action.payload?.data;
        if (action.payload) state.loading = false;
      },
      setApproachDataFromCache: (state, action) => {
        state.approachData = action.payload?.data;
        if (action.payload) state.loading = false;
      },
      setComplianceDataFromCache: (state, action) => {
        state.complianceData = action.payload?.data;
        if (action.payload) state.loading = false;
      },
      setBlogDetailsFromCache: (state, action) => {
        state.blogDetails = action.payload?.data;
        if (action.payload) state.loading = false;
      },
      setFooterDataFromCache: (state, action) => {
        state.footerData = action.payload?.data;
        if (action.payload) state.loading = false;
      }
    },

    extraReducers: (builder) => {
        builder

        .addCase(cmmcScreenData.pending, (state) => {
            state.loading = true;
            state.error = null;
          })
          .addCase(cmmcScreenData.fulfilled, (state, action) => {
            state.loading = false;
            state.error = null;
            state.cmmcData = action.payload?.data;
          })
          .addCase(cmmcScreenData.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload?.message;
          })

          .addCase(industryScreenData.pending, (state) => {
            state.loading = true;
            state.error = null;
          })
          .addCase(industryScreenData.fulfilled, (state, action) => {
            state.loading = false;
            state.error = null;
            state.industryData = action.payload?.data;
          })
          .addCase(industryScreenData.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload?.message;
          })

          .addCase(approachScreenData.pending, (state) => {
            state.loading = true;
            state.error = null;
          })
          .addCase(approachScreenData.fulfilled, (state, action) => {
            state.loading = false;
            state.error = null;
            state.approachData = action.payload?.data;
          })
          .addCase(approachScreenData.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload?.message;
          })

          .addCase(complianceScreenData.pending, (state) => {
            state.loading = true;
            state.error = null;
          })
          .addCase(complianceScreenData.fulfilled, (state, action) => {
            state.loading = false;
            state.error = null;
            state.complianceData = action.payload?.data;
          })
          .addCase(complianceScreenData.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload?.message;
          })

          .addCase(getBlogDetails.pending, (state) => {
            state.loading = true;
            state.error = null;
          })
          .addCase(getBlogDetails.fulfilled, (state, action) => {
            state.loading = false;
            state.error = null;
            state.blogDetails = action.payload?.data;
          })
          .addCase(getBlogDetails.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload?.message;
          })

          .addCase(globalFooter.pending, (state) => {
            state.loading = true;
            state.error = null;
          })
          .addCase(globalFooter.fulfilled, (state, action) => {
            state.loading = false;
            state.error = null;
            state.footerData = action.payload?.data;
          })
          .addCase(globalFooter.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload?.message;
          })


    }
  });

  export default homeSlice.reducer;