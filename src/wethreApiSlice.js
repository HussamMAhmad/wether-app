import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchweather = createAsyncThunk(
  "weatherapi/fetchweather",
  async () => {
    const response = await axios.get(
      "https://api.openweathermap.org/data/2.5/weather?lat=34.8190&lon=36.1192&appid=64236d52b52d1ed8e7f02c12b9840ad1"
      // {
      //   cancelToken: new axios.CancelToken((c) => {
      //       cancelAxios = c;
      //   }),
      // }
    );
    const datatemp = Math.round(response.data.main.temp - 272.15);
    const datatempMax = Math.round(response.data.main.temp_max - 272.15);
    const datatempMin = Math.round(response.data.main.temp_min - 272.15);
    const des = response.data.weather[0].description;
    const wethericon = `https://openweathermap.org/img/wn/${response.data.weather[0].icon}@2x.png`;
    return {
      number: datatemp,
      description: des,
      maxTemp: datatempMax,
      minTemp: datatempMin,
      icon: wethericon,
    };
    // settemp({
    //   number: datatemp,
    //   description: des,
    //   maxTemp: datatempMax,
    //   minTemp: datatempMin,
    //   icon: wethericon,
    // });
  }
);

const counterSlice = createSlice({
  name: "weather",
  initialState: {
    value: "re",
    weather: {},
    isloading: false,
  },
  reducers: {
    sum: (currentstate, action) => {
      console.log("the current state for add is : ", currentstate);
      console.log("the action for add is : ", action);
      currentstate.value = "changed";
      console.log(currentstate.value);
    },
  },
  extraReducers(builer) {
    builer
      .addCase(fetchweather.pending, (state) => {
        state.isloading = true;
      })
      .addCase(fetchweather.fulfilled, (state, action) => {
        state.isloading = false;
        console.log('#####'); 
        console.log("action is " , action);
        state.weather = action.payload ;
      })
      .addCase(fetchweather.rejected, (state) => {
        state.isloading = true;
      });
  },
});

export const { sum } = counterSlice.actions;
export default counterSlice.reducer;
