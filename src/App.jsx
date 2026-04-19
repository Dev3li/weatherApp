import { useEffect, useState } from "react";

//  MATERIAL UI COMPONENTS
import { createTheme, ThemeProvider } from "@mui/material/styles";
import Container from "@mui/material/Container";
import CloudIcon from "@mui/icons-material/Cloud";
import SunnyIcon from "@mui/icons-material/Sunny";
import BedtimeIcon from "@mui/icons-material/Bedtime";
import CloudySnowingIcon from "@mui/icons-material/CloudySnowing";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";

// EXTERNAL LIBRARIER
import axios from "axios";
import "./i18n";
import { useTranslation } from "react-i18next";

// Theme To Handel Fonts
const theme = createTheme({
  typography: {
    fontFamily: '"IBM Plex Sans Arabic", sans-serif',
  },

  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          fontFamily: '"IBM Plex Sans Arabic", sans-serif',
        },
      },
    },
  },
});

const App = () => {
  const [weather, setWeather] = useState({
    address: "",
    temp: 0,
    tempMax: 0,
    tempMin: 0,
    dateTime: "",
    conditions: "",
    icon: "",
  });
  //  to change language
  const { t, i18n } = useTranslation();

  // handel language
  const toggleLang = () => {
    const lang = i18n.language === "ar" ? "en" : "ar";
    i18n.changeLanguage(lang);
    localStorage.setItem("lang", lang);
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  };

  // FIXME: Hnadel Icon
  function handelIcon() {
    switch (weather.icon) {
      case "clear-day":
        return <SunnyIcon />;
      case "clear-night":
        return <BedtimeIcon />;
      case "cloudy-day":
        return <CloudIcon />;
      case "cloudy-night":
        return <CloudIcon />;
      case "rainy-day":
        return <CloudIcon />;
      case "rainy-night":
        return <CloudIcon />;
      case "snowy-day":
        return <CloudySnowingIcon />;
      case "snowy-night":
        return <CloudySnowingIcon />;
      case "windy-day":
        return <CloudIcon />;
      case "windy-night":
        return <CloudIcon />;
      default:
        return <CloudIcon />;
    }
  }

  useEffect(() => {
    document.documentElement.dir = i18n.language === "ar" ? "rtl" : "ltr";
  }, [i18n.language]);

  // Fetch Data From API
  useEffect(() => {
    // TODO:Handel Chose User His Location
    const apiKey = "L4BDBT6GE7EPWM8KNM56NC7GK";
    const baseUrl =
      "https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/";
    const url = `${baseUrl}${"Asyut,Dairut"}?unitGroup=metric&key=${apiKey}&contentType=json`;

    // Abort Controller To Cancel The Request If The Component Unmount
    const controller = new AbortController();
    // Make a request for a user with a given ID
    axios
      .get(url, {
        signal: controller.signal,
      })
      .then(function (response) {
        // handle success
        setWeather({
          address: response.data.address,
          temp: response.data.days[0].temp,
          tempMax: response.data.days[0].tempmax,
          tempMin: response.data.days[0].tempmin,
          dateTime: response.data.days[0].datetime,
          conditions: response.data.days[0].conditions,
          icon: response.data.days[0].icon,
        });
      })
      .catch(function (error) {
        // handle error
        console.log(error);
      });
    return () => {
      controller.abort();
      console.log("canseled");
    };
  }, []);

  return (
    <ThemeProvider theme={theme}>
      <Container maxWidth="sm">
        {/* CONTENT CONTENIR */}
        <div className="flex flex-col justify-center items-center h-screen ">
          {/* CARD */}
          <div className="p-2.5 rounded-2xl text-white bg-blue-900 w-full">
            {/* CONTENT */}
            <div>
              {/* CITY & TIME */}
              <div className="flex items-end justify-between max-sm:gap-2 p-3.5 gap-6">
                <Typography
                  variant="h2"
                  gutterBottom
                  className="max-sm:text-3xl!"
                >
                  {weather.address}
                </Typography>
                <Typography variant="h5" className="text-sm! ">
                  {weather.dateTime}
                </Typography>
              </div>
              {/*== CITY & TIME ==*/}
              <hr className="border-gray-500" />
              <div className="flex gap-20 max-sm:gap-5 justify-around mb-3 max-sm:p-3">
                {/* DEGREE & DESCRIPTION */}
                <div>
                  {/* TEMP */}
                  <div className="flex justify-center items-center relative">
                    <Typography
                      variant="h1"
                      gutterBottom
                      className="text-start"
                    >
                      {weather.temp}
                    </Typography>
                    {/* TODO: TEMP IMAGE  */}
                    <div className="absolute top-5 -inset-e-10">
                      {handelIcon()}
                    </div>
                  </div>
                  {/*== TEMP ==*/}
                  <Typography
                    variant="h6"
                    gutterBottom
                    className="text-start text-sm!"
                  >
                    {weather.conditions}
                  </Typography>
                  {/* MIN & MAX */}
                  <div className="flex gap-4 max-sm:flex-col max-sm:gap-0">
                    <h5>
                      {t("min")}: {weather.tempMin}
                    </h5>
                    <h5 className="max-sm:hidden">|</h5>
                    <h5>
                      {t("max")}: {weather.tempMax}
                    </h5>
                  </div>
                </div>
                {/*== DEGREE & DESCRIPTION ==*/}
                <CloudIcon className="w-50! h-50! max-sm:w-35! " />
              </div>
            </div>
            {/*== CONTENT ==*/}
          </div>
          <Button
            onClick={toggleLang}
            variant="text"
            className="self-end text-white! mt-3! "
          >
            {t("lang")}
          </Button>
        </div>
      </Container>
    </ThemeProvider>
  );
};

export default App;
