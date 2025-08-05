import styled from "styled-components";
import Title from "@/components/UI/Title/Title";
import Image from "next/image";

export const AccountBox = styled.div.attrs({
    className: 'fixed bottom-4 left-3 border border-grey-100 rounded-md p-3 flex gap-2.5 items-center w-[211px] bg-white',
})``

export const InfoWrapper = styled.div.attrs({
    className: 'flex flex-col gap-1.5 items-start',
})``

export const TitleStyled = styled(Title).attrs({
    className: '!font-semibold',
    size: 'xs',
})``

export const Avatar = styled(Image).attrs({
    className: 'w-8 h-8 rounded-full flex items-center justify-center',
})``