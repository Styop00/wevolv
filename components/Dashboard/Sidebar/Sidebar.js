'use client'

import {useSidebar} from "@/hooks/useSidebar";
import SidebarItem from "@/components/Dashboard/Sidebar/SidebarItem/SidebarItem";
import {SideBarStyled} from "@/components/Dashboard/Sidebar/Sidebar.styled";
import SidebarHeader from "@/components/Dashboard/Sidebar/SidebarHeader/SidebarHeader";
import Account from "@/components/Dashboard/Account/Account";

const Sidebar = () => {
    const {sidebarItems, checkIsActive} = useSidebar()
    return (
        <>
            <SidebarHeader/>
            <SideBarStyled>
                {
                    sidebarItems.map((item) => (
                        <SidebarItem key={item.key} item={item} isActive={checkIsActive(item.key)}/>
                    ))
                }
            </SideBarStyled>
            <Account/>
        </>
    );
};

export default Sidebar;