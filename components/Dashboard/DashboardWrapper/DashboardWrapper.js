'use client'

import {DashboardContainer, DashboardWrapperStyled, ResponsiveCol, SidebarCol} from "./DashboardWrapper.styled";
import Sidebar from "@/components/Dashboard/Sidebar/Sidebar";
import SidebarMobile from "@/components/Dashboard/SidebarMobile/SidebarMobile";
import SidebarModal from "@/components/Dashboard/SidebarMobile/SidebarModal/SidebarModal";

const DashboardWrapper = ({children, header}) => {
    return (
        <DashboardWrapperStyled>
            <DashboardContainer>
                <SidebarCol>
                    <Sidebar/>
                </SidebarCol>
                <SidebarMobile/>
                <ResponsiveCol>
                    {header}
                    {children}
                </ResponsiveCol>
                <SidebarModal/>
            </DashboardContainer>
        </DashboardWrapperStyled>
    );
};

export default DashboardWrapper;
