import {useEffect,useState } from 'react';
import { useLocation } from 'react-router-dom';
import SideBarContentForNavigation from "./SideBarForNavigation"
import SideBarForNotebook from './SideBarForNotebook';
const GlobalSideBar = () => {
    const loc=useLocation();
    

    return (
        /^\/notebooks\/[^/]+\/entries\/?$/.test(loc.pathname)
            ? <SideBarForNotebook />
            : <SideBarContentForNavigation />
    );

}

export default GlobalSideBar

