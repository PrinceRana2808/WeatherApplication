import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_KEY = process.env.REACT_APP_OPENWEATHERMAP_API_KEY;
const BASE_URL = 'https://api.openweathermap.org/data/2.5';
export const fetchWeatherByCity = createAsyncThunk(
    'weather/fetchByCity',
    async (city) => {
        const response = await axios.get(
            `${BASE_URL}/weather?q=${city}&appid=${API_KEY}&units=metric`
        );
        return response.data;
    }
);
export const fetchWeatherDetail = createAsyncThunk(
    'weather/fetchDetail',
    async ({ lat, lon }) => {
        const response = await axios.get(
            `${BASE_URL}/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
        );
        return response.data;
    }
);

const weatherSlice = createSlice({
    name: 'weather',
    initialState: {
        currentWeather: null,
        weatherDetail: null,
        searchResults: [],
        loading: false,
        error: null,
    },
    reducers: {
        clearError: (state) => {
            state.error = null;
        },
        clearWeatherDetail: (state) => {
            state.weatherDetail = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchWeatherByCity.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchWeatherByCity.fulfilled, (state, action) => {
                state.loading = false;
                state.currentWeather = action.payload;
                state.searchResults = [action.payload];
            })
            .addCase(fetchWeatherByCity.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            })
            .addCase(fetchWeatherDetail.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchWeatherDetail.fulfilled, (state, action) => {
                state.loading = false;
                state.weatherDetail = action.payload;
            })
            .addCase(fetchWeatherDetail.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            });
    },
});

export const { clearError, clearWeatherDetail } = weatherSlice.actions;
export default weatherSlice.reducer;
