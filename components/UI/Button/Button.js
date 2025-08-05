'use client';

import {ButtonStyled} from "@/components/UI/Button/Button.styled";
import Link from "next/link";

const Button = (
    {
        variant,
        color,
        size,
        api,
        endpoint,
        initialValues,
        children,
        disabled,
        ...props
    }
) => {
    const Component = props.href ? Link : null;

    return (
        <ButtonStyled
            {...props}
            variant={variant}
            color={color}
            size={size}
            as={Component}
            disabled={disabled}
        >
            {children}
        </ButtonStyled>
    );
}


export default Button;
