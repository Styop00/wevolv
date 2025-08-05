import {MobileHeaderWrapper} from "@/components/Dashboard/SidebarMobile/SidebarMobile.styled";
import LogoIcon from "@/public/icons/logo.svg";
import BurgerMenuIcon from "@/public/icons/burger-menu.svg";
import Button from "@/components/UI/Button/Button";
import {useModal} from "@/hooks/useModal";

const SidebarMobile = () => {
    const sidebarModal = useModal('sidebar')

    return (
        <MobileHeaderWrapper>
            <LogoIcon />
            <Button variant={'none'} onClick={() => sidebarModal.show()}>
                <BurgerMenuIcon/>
            </Button>
        </MobileHeaderWrapper>
    );
};

export default SidebarMobile;