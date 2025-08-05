'use client'

import styled from "styled-components"

export const DashboardWrapperStyled = styled.div.attrs({
    className: '',
})``

export const DashboardContainer = styled.div.attrs({
    className: 'my-0 mx-auto flex flex-col lg:flex-row',
})``

export const SidebarCol = styled.div.attrs({
    className: 'mr-9 hidden lg:block w-[235px] border-r border-grey-100 min-h-screen',
})``

export const ResponsiveCol = styled.div.attrs({
    className: 'min-h-full w-full lg:w-[calc(100%-235px)] pt-10 md:max-w-[1034px] 2xl:max-w-320 @container px-4 lg:px-0 lg:pr-4',
})``