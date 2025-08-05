import styled from "styled-components";
import Button from "@/components/UI/Button/Button";

export const DottedActionsStyled = styled.div.attrs({
    className: 'cursor-pointer relative'
})``

export const ActionsWrapper = styled.div.attrs({
    className: 'absolute right-0 top-full !py-2.5 mt-2 w-max bg-white rounded-lg shadow-3xl z-100'
})``

export const ActionButton = styled(Button).attrs(({$danger}) => ({
    className: `!w-full justify-start !px-5 !py-1.5 ${$danger ? '!text-red-500' : '!text-grey-800'} hover:!bg-grey-100 !rounded-none`,
    variant: 'none',
    size: 'sm'
}))``