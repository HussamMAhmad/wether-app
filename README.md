# 🌤️ Weather Dashboard (Redux + Material UI)

A dynamic and responsive weather application built with **React 19**, **Redux Toolkit**, and **Material UI**. This project demonstrates the integration of third-party APIs with a centralized state management system, featuring a fully localized interface (Arabic/English) with automatic RTL/LTR layout switching.

---

## ✨ Features

-   🌍 **Multi-language Support:** Seamlessly toggle between Arabic and English using `react-i18next`.
-   🔄 **State Management:** Utilizes **Redux Toolkit** for handling global state, including asynchronous API calls via `createAsyncThunk`.
-   🎨 **Modern UI:** Styled with **Material UI (MUI)**, featuring a custom theme, responsive containers, and IBM plex fonts for enhanced Arabic typography.
-   📅 **Time & Date Formatting:** Integrated with `Moment.js` to provide localized dates and times.
-   ⏳ **Loading States:** Smooth user experience with MUI `CircularProgress` during data fetching.
-   📱 **Responsive Design:** Fully optimized for different screen sizes, centering the weather card perfectly on all devices.

---

## 🛠 Tech Stack

-   **Framework:** [React 19](https://react.dev/)
-   **State Management:** [Redux Toolkit](https://redux-toolkit.js.org/)
-   **UI Library:** [Material UI (MUI)](https://mui.com/)
-   **Localization:** [i18next](https://www.i18next.com/) & [react-i18next](https://react.i18next.com/)
-   **Date Handling:** [Moment.js](https://momentjs.com/)
-   **Icons:** [MUI Icons](https://mui.com/material-ui/material-icons/)

---

## 🏗 Architecture & Logic

The project follows a clean architecture by separating logic from the UI:
1.  **Slices (Redux):** The weather data fetching logic is encapsulated in `wethreApiSlice.js`, handling the pending, fulfilled, and rejected states.
2.  **Localization Logic:** Dynamically updates the document direction (`dir="rtl" / "ltr"`) and the locale of `moment` and `i18n` based on the user's choice.
3.  **Theming:** A custom `ThemeProvider` is used to maintain a consistent color palette (`#0d47a1`) and custom font families across the app.

---

## 🚀 Getting Started

To run this project locally:

### 1. Clone the repository
```bash
git clone [https://github.com/HussamMAhmad/weather-app-redux.git](https://github.com/HussamMAhmad/weather-app-redux.git)
cd weather-app-redux
