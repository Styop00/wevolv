import {
    MobileSidebarHeaderWrapper, SidebarItemsWrapper,
    SidebarModalStyled
} from "@/components/Dashboard/SidebarMobile/SidebarModal/SidebarModal.styled";
import SidebarItem from "@/components/Dashboard/Sidebar/SidebarItem/SidebarItem";
import Account from "@/components/Dashboard/Account/Account";
import {useSidebar} from "@/hooks/useSidebar";
import {useModal} from "@/hooks/useModal";
import LogoIcon from "@/public/icons/logo.svg";
import CloseIcon from "@/public/icons/close-icon.svg";
import Button from "@/components/UI/Button/Button";
import {usePathname} from "next/navigation";
import {useEffect} from "react";

const SidebarModal = () => {
    const {sidebarItems, checkIsActive} = useSidebar()
    const modal = useModal('sidebar')
    const pathname = usePathname()

    useEffect(() => {
        modal.hide()
    }, [pathname]);

    return (
        <SidebarModalStyled name={'sidebar'} key={'sidebar'} $open={modal.isOpen}>
            <MobileSidebarHeaderWrapper>
                <LogoIcon/>
                <Button variant={'none'} onClick={() => modal.hide()}>
                    <CloseIcon/>
                </Button>
            </MobileSidebarHeaderWrapper>
            <SidebarItemsWrapper>
                {
                    sidebarItems.map((item) => (
                        <SidebarItem key={item.key} item={item} isActive={checkIsActive(item.key)}/>
                    ))
                }
            </SidebarItemsWrapper>
            <Account/>
        </SidebarModalStyled>
    );
};

export default SidebarModal;