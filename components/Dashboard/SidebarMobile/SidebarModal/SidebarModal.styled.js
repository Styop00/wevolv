import styled from "styled-components";

export const SidebarModalStyled = styled.div.attrs(({$open}) => ({
    className: `top-0 left-0 lg:hidden bg-white w-full min-h-full overflow-y-auto z-999 flex flex-col gap-5 ${$open ? 'fixed' : 'hidden'}`,
}))``

export const MobileSidebarHeaderWrapper = styled.div.attrs({
    className: 'flex items-center justify-between w-full px-4 py-2',
})``

export const SidebarItemsWrapper = styled.div.attrs({
    className: 'overflow-y-auto mb-20',
})`
    max-height: calc(100vh - 80px - 72px);
`