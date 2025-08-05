import {BaseInputLabel, BaseInputStyled, BaseInputWrapper} from "@/components/UI/Inputs/BaseInput/BaseInput.styled";

const BaseInput = ({label, name, inputProps, error, onFieldChange, onChange, hideError = false, ...props}) => {
    return (
        <BaseInputWrapper {...props}>
            {label && <BaseInputLabel>{label}</BaseInputLabel>}
            <BaseInputStyled
                {...inputProps}
                placeholder={inputProps?.placeholder || label}
                onChange={(e) => {
                    inputProps?.onChange?.(e)
                    onChange?.(e.target.value)
                }}
            />
        </BaseInputWrapper>
    );
};

export default BaseInput;