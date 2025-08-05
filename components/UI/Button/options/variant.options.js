import {css} from "styled-components";

const variantOptions = {
    standard: css`
        border: none;
        color: var(--color-grey-800, green);
        background: transparent;
    `,
    outline: css`
        &, &:hover {    
            border: solid 1px var(--color-grey-200, black);
            color: var(--color-grey-800, green);
            background: transparent;
        }
    `,
    danger: css`
        &, &:hover {
            border: solid 1px var(--color-red-500, red);
            color: var(--color-red-500, red);
            background: transparent;
        }
    `,
    'purple-gradient': css`
        &, &:hover {
            color: var(--color-beige-500, white);
            background: linear-gradient(101.08deg, var(--color-primary-700) 2.11%, var(--color-primary-700) 52.03%, var(--color-primary-600) 100%);
        }
    `,
    none: css`
        background: transparent;
        padding: 0 !important;
        border: none;
    `
}

export const getVariantStyles = ({variant}) => variantOptions[variant] ?? variantOptions['outline']
