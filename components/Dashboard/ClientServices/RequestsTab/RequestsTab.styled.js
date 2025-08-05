import styled from "styled-components";
import {ServiceSearchInput} from "@/components/UI/Inputs/SearchInput/SearchInput.styled";

export const HeaderActions = styled.div.attrs({
    className: "flex items-center justify-between gap-2"
})`
    ${ServiceSearchInput} {
        max-width: 360px;

        @media (max-width: 640px) {
            max-width: 200px;
        }
    }
`

export const RequestsTabWrapper = styled.div.attrs({
    className: "flex flex-col gap-5 justify-between"
})``