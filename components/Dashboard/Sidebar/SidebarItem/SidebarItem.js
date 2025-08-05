'use client'
import {SidebarItemWrapper} from "@/components/Dashboard/Sidebar/SidebarItem/SidebarItem.styled";

const SidebarItem = ({item, isActive, onClick}) => {

    return (
        <SidebarItemWrapper href={item.key} onClick={onClick} className={isActive ? 'bg-primary-100 text-primary-500' : ''}>
            {item.icon}
            <span>{item.name}</span>
        </SidebarItemWrapper>
    );
};

export default SidebarItem;