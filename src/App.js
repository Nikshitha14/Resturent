import React from 'react';
import ReactDOM from 'react-dom/client';
import { createBrowserRouter, Outlet, RouterProvider } from 'react-router-dom';
import About from './common/about/About';
import Error from './common/error/Error';
import Header from './common/header/Header';
import Contact from './common/contact/Contact'
import Resturantent from './common/resturantent/Resturantent';
import MenuCard from './common/resturantent/menucard/MenuCard';
import useOnlineStatus from './hooks/useOnlineStatus';
import FlappyBird from './common/offlinegame/FlappyBird';
import './styles/main.scss';


const API_URL = process.env.API_URL;
const PORT = process.env.PORT;


const App = () => {
    const online = useOnlineStatus();
  
  if (!online) {
        return (
            <>
                <Header />
                <FlappyBird />
            </>
        );
    }

    return (
        <>
            <Header />
            <Outlet />
        </>
    )
}

const appRouter = createBrowserRouter([
    {
        path: '/',
        element: <App />,
        errorElement: <Error />,
        children: [
            {
                path: '/',
                element: <Resturantent />
            },
            {
                path: '/about',
                element: <About />,
            },
            {
                path: '/contact',
                element: <Contact />
            },
            {
                path: '/resturantent/:id',
                element: <MenuCard />,
            }
        ]
    },
])

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<RouterProvider router={appRouter} />)