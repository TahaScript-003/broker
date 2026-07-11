import { createBrowserRouter } from "react-router-dom";
import { Suspense, lazy } from "react";
import MainLayout from "../layouts/MainLayout";
import FAQ from "../pages/FAQ";
import Register from "../pages/Register";
import Login from "../pages/Login";
import Contact from "../pages/Contact";
import PanelLayout from "../layouts/PanelLayout";
import Trade from "../pages/P_Trade";
import P_TradeSinglePage from "../pages/P_TradeSinglePage";
import P_TradingHistory from "../pages/P_TradingHistory";
import P_Verfication from "../pages/P_Verfication";
import Loading from "../pages/Loading"
import P_Portfolio from "../pages/P_Portfolio";


const Home = lazy(() => import("../pages/Home"));


export const AppRoutes = createBrowserRouter([
    {
        path: '/',
        element: <MainLayout />,
        children: [
            {
                index: true,
                path: '/',
                element: (
                    <Suspense fallback={<Loading />}>
                        <Home />
                    </Suspense>
                )
            },
            {
                path: 'faq',
                element: <FAQ />
            },
            {
                path: 'contact',
                element: <Contact />
            }
        ]
    },
    {
        path: '/register',
        element: <Register />
    },
    {
        path: '/login',
        element: <Login />
    },
    {
        path: '/panel',
        element: <PanelLayout />,
        children: [
            {
                index: true,
                path: '/panel',
                element: <Trade />
            },
            {
                path: '/panel/:stockName',
                element: <P_TradeSinglePage />
            },
            {
                path: 'trading-history',
                element: <P_TradingHistory />
            },
            {
                path: 'portfolio',
                element: <P_Portfolio/>
            },
            {
                path: 'verification',
                element: <P_Verfication />
            },

        ]
    }

])