import {SidebarHeaderStyled} from "@/components/Dashboard/Sidebar/SidebarHeader/SidebarHeader.styled";
import LogoIcon from "@/public/icons/logo.svg"

const SidebarHeader = () => {
    return (
        <SidebarHeaderStyled>
            <LogoIcon />
        </SidebarHeaderStyled>
    );
};

export default SidebarHeader;