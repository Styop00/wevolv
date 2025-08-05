import {css} from "styled-components";

const sizeOptions = {
    xs: css`
        font-size: var(--text-sm);
        line-height: var(--text-sm--line-height);
        font-weight: 400;

        @media (max-width: 640px) {
            font-size: var(--text-xs);
            line-height: var(--text-xs--line-height);
            font-weight: 400;
        }
    `,
    sm: css`
        font-size: var(--text-base);
        line-height: var(--text-base--line-height);
        font-weight: 500;
        
        @media (max-width: 640px) {
            font-size: var(--text-sm);
            line-height: var(--text-sm--line-height);
            font-weight: 500;
        }
    `,
    md: css`
        font-size: var(--text-xl);
        line-height: var(--text-xl--line-height);
        font-weight: 500;
        
        @media (max-width: 640px) {
            font-size: var(--text-base);
            line-height: var(--text-base--line-height);
            font-weight: 500;
        }
    `,
    lg: css`
        font-size: var(--text-2xl);
        line-height: var(--text-2xl--line-height);
        font-weight: 700;
        
        @media (max-width: 640px) {
            font-size: var(--text-xl);
            line-height: var(--text-xl--line-height);
            font-weight: 700;
        }
    `,
    xl: css`
        font-size: var(--text-4xl);
        line-height: var(--text-4xl--line-height);
        font-weight: 700;
        
        @media (max-width: 640px) {
            font-size: var(--text-3xl);
            line-height: var(--text-3xl--line-height);
            font-weight: 700;
        }
    `,
};

export const getSizeStyles = ({size}) => sizeOptions[size] ?? sizeOptions['md']