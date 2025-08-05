'use client'

import styled from 'styled-components';
import Label from "@/components/UI/Label/Label";

export const BaseInputWrapper = styled.div.attrs({
    className: 'w-full min-w-50 relative'
})``

export const BaseInputLabel = styled(Label)``

export const BaseInputStyled = styled.input.attrs({
    className: 'w-full h-12 border border-grey-300 focus:border-grey-300 rounded-lg px-4 py-2 max-md:text-sm md:py-3 focus:outline-none ' +
        'focus:ring-transparent focus:shadow-none active:outline-none focus-within:outline-none focus:ring-2 ' +
        'focus:ring-secondary-300 placeholder-shown:truncate placeholder:text-grey-300'
})``