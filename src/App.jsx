import React from "react"
import { RouterProvider } from "react-router-dom"
import { AppRoutes } from "./routes/AppRoutes"
import '../src/assets/styles/entry-point.css'
import { AuthProvider } from "../src/contexts/AuthContext"
import { useEffect } from "react"
import AOS from "aos";
import "aos/dist/aos.css";
import { StocksProvider } from "./contexts/StocksContext"
import { TradeProvider } from "./contexts/TradeContext"
import { ThemeProvider } from "./contexts/ThemeContext"


function App() {

  useEffect(() => {
    AOS.init({
      duration: 1000,
      easing: 'ease-in-out',
      once: false,
      mirror: true
    });

  }, []);


  return (
    <AuthProvider>
      <StocksProvider>
        <TradeProvider>
          <ThemeProvider>
            {/* Other Components */}
            <RouterProvider router={AppRoutes} />
          </ThemeProvider>
        </TradeProvider>
      </StocksProvider>
    </AuthProvider>

  )
}

export default App
