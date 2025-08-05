import styled from "styled-components";
import TextInput from "@/components/UI/Inputs/TextInput/TextInput";
import {BaseInputStyled} from "@/components/UI/Inputs/BaseInput/BaseInput.styled";

export const ServiceSearchInput = styled(TextInput)`
    ${BaseInputStyled} {
        background-image: url('/icons/search.svg');
        background-repeat: no-repeat;
        background-position-y: center;
        background-position-x: 16px;
        background-size: 24px 24px;
        padding-left: 48px;

        @media (max-width: 640px) {
            background-position-x: 8px;
            padding-left: 40px;
        }
    }
`