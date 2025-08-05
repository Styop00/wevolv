'use client'

import styled from "styled-components";
import {getVariantStyles} from "@/components/UI/Button/options/variant.options";
import {getSizeStyles} from "@/components/UI/Button/options/size.options";

export const ButtonStyled = styled.button.attrs(({disabled}) => ({
    className: `relative h-auto transition-none rounded-lg flex gap-2 items-center justify-center 
    leading-[19px] hover:transition-none disabled:opacity-75 ${disabled ? 'cursor-not-allowed' : 'cursor-pointer'}
    `,
}))`
    ${getVariantStyles}
    ${getSizeStyles}
`
