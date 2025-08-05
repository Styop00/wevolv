import {css} from "styled-components";

const sizeOptions = {
    xs: css`
        font-size: var(--text-xs);
        line-height: var(--text-xs--line-height);
    `,
    sm: css`
        font-size: var(--text-sm);
        line-height: var(--text-sm--line-height);

        @media (max-width: 640px) {
            font-size: var(--text-xs);
            line-height: var(--text-xs--line-height);
        }
    `,
    md: css`
        font-size: var(--text-base);
        line-height: var(--text-base--line-height);
        
        @media (max-width: 640px) {
            font-size: var(--text-sm);
        line-height: var(--text-sm--line-height);
        }
    `,
    lg: css`
        font-size: var(--text-lg);
        line-height: var(--text-lg--line-height);

        @media (max-width: 640px) {
            font-size: var(--text-base);
            line-height: var(--text-base--line-height);
        }
    `,
    xl: css`
        font-size: var(--text-xl);
        line-height: var(--text-xl--line-height);

        @media (max-width: 640px) {
            font-size: var(--text-lg);
            line-height: var(--text-lg--line-height);
        }
    `,
};

export const getSizeStyles = ({size}) => sizeOptions[size] ?? sizeOptions['md']