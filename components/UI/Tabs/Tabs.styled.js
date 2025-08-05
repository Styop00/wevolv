'use client'

import styled from "styled-components";
import Button from "@/components/UI/Button/Button";

export const TabsStyled = styled.div.attrs({
    className: "w-full flex flex-col gap-6"
})``

export const TabsWrapper = styled.div.attrs({
    className: "flex items-center gap-3 w-full justify-between"
})``

export const TabButtonsWrapper = styled.div.attrs({
    className: "flex items-center gap-3"
})``

export const TabButton = styled(Button).attrs(({$isActive}) => ({
    className: `!rounded-2xl !px-4 !py-2 cursor-pointer ${$isActive ? 'shadow-3xl' : 'shadow-[0_10px_34px_0_#DCDBE140] text-grey-500'}`,
    variant: 'none'
}))``