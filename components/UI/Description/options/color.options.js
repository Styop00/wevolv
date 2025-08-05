import {css} from "styled-components";

const colorOptions = {
    brand: css`
        color: var(--color-primary-700);
    `,
    primary: css`
        color: var(--color-grey-800);
    `,
    secondary: css`
        color: var(--color-grey-500);
    `,
    dark: css`
        color: var(--color-grey-700);
    `
};
export const getColorStyles = ({color}) => colorOptions[color] ?? colorOptions['primary']