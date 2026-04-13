import "./App.css";
import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchweather } from "./wethreApiSlice";

// component MUI
import CircularProgress from "@mui/material/CircularProgress";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import Typography from "@mui/material/Typography";
import Container from "@mui/material/Container";
import CloudIcon from "@mui/icons-material/Cloud";
import Button from "@mui/material/Button";

// External libreries
import moment from "moment";
import "moment/min/locales";
import { useTranslation } from "react-i18next";

moment.locale("ar");
const theme = createTheme({
  palette: {
    light: "#b2dfdb",
    dark: "#004d40",
  },
  typography: {
    fontFamily: ["ibm"],
  },
});

export default function App() {
  const { t, i18n } = useTranslation();
  const [lang, setlang] = useState("ar");
  function handlelanguag() {
    if (lang === "en") {
      setlang("ar");
      i18n.changeLanguage("ar");
      moment.locale("ar");
    } else {
      setlang("en");
      i18n.changeLanguage("en");
      moment.locale("en");
    }
  }
  const weather = useSelector((state) => state.weth.weather);
  const loading = useSelector((state) => state.weth.isloading);
  const dispatch = useDispatch();
  const direction = lang === "ar" ? "rtl" : "ltr";
  const dataandtime = moment().format("MMMM Do YYYY");
  useEffect(() => {
    dispatch(fetchweather());
    i18n.changeLanguage(lang);
  }, [dispatch, i18n , lang]);
  return (
    <>
      <ThemeProvider theme={theme}>
        <Container
          maxWidth="sm"
          style={{
            height: "100vh",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <div style={{ width: "100%" }}>
            {/* card content */}
            <div
              style={{
                backgroundColor: "#0d47a1",
                borderRadius: "10px",
                boxShadow:
                  "rgba(0, 0, 0, 0.16) 0px 3px 6px, rgba(0, 0, 0, 0.23) 0px 3px 6px",
              }}
            >
              {/* location and time */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-around",
                  alignItems: "end",
                  color: "white",
                }}
                dir={direction}
              >
                <Typography variant="h1" style={{ marginRight: "10px" }}>
                  {t("safita")}
                </Typography>
                <Typography variant="h6" style={{ marginRight: "10px" }}>
                  {dataandtime}
                </Typography>
              </div>
              <hr style={{ width: "90%" }}></hr>
              {/* decrese */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-around",
                  textAlign: "right",
                  color: "white",
                }}
                dir={direction}
              >
                {loading ? <CircularProgress style={{ color: "white" }} /> : ""}
                <div>
                  <div style={{ display: "flex" }}>
                    <Typography variant="h1" style={{ marginRight: "10px" }}>
                      {weather.number}
                    </Typography>
                    <img src={weather.icon} alt="wether state" />
                  </div>
                  <Typography variant="h5" style={{ marginRight: "10px" }}>
                    {weather.description}
                  </Typography>
                  <Typography variant="h6" style={{ marginRight: "10px" }}>
                    {t("min")}: {weather.minTemp} | {t("max")} :{" "}
                    {weather.maxTemp}
                  </Typography>
                </div>
                <CloudIcon style={{ fontSize: "200px" }} />
              </div>
            </div>
            {/*== card content ==*/}
            {/* translate section */}
            <div style={{ marginTop: "10px" }} dir={direction}>
              <Button
                variant="contained"
                style={{ fontWeight: "700" }}
                onClick={handlelanguag}
              >
                {lang === "en" ? "Arabic" : "english"}
              </Button>
            </div>
            {/*== translate section ==*/}
          </div>
        </Container>
      </ThemeProvider>
    </>
  );
}
