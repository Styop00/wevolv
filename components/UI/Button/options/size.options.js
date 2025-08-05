import {css} from "styled-components";

const sizeOptions = {
    xs: css`
        font-size: var(--text-xs);
        line-height: var(--text-xs--line-height);
        padding-inline: calc(var(--spacing) * 2);
        padding-block: var(--spacing);
    `,
    sm: css`
        font-size: var(--text-sm);
        line-height: var(--text-sm--line-height);
        padding-inline: calc(var(--spacing) * 4);
        padding-block: var(--sm-button-block-padding);
        height: calc(var(--spacing) * 9);

        @media (max-width: 640px) {
            font-size: var(--text-xs);
            line-height: var(--text-xs--line-height);
            padding-inline: calc(var(--spacing) * 2);
            padding-block: var(--spacing);
            height: calc(var(--spacing) * 9);
        }
    `,
    md: css`
        font-size: var(--text-base);
        line-height: var(--text-base--line-height);
        padding-inline: calc(var(--spacing) * 6);
        padding-block: calc(var(--spacing) * 3);

        @media (max-width: 640px) {
            font-size: var(--text-sm);
            line-height: var(--text-sm--line-height);
            padding-inline: calc(var(--spacing) * 4);
            padding-block: var(--sm-button-block-padding);
        }
    `,
    lg: css`
        font-size: var(--text-lg);
        line-height: var(--text-lg--line-height);
        padding-inline: calc(var(--spacing) * 8);
        padding-block: calc(var(--spacing) * 4);
        
        @media (max-width: 640px) {
            font-size: var(--text-base);
            line-height: var(--text-base--line-height);
            padding-inline: calc(var(--spacing) * 6);
            padding-block: calc(var(--spacing) * 3);
        }
    `,
    xl: css`
        font-size: var(--text-xl);
        line-height: var(--text-xl--line-height);
        padding-inline: calc(var(--spacing) * 10);
        padding-block: calc(var(--spacing) * 5);
        
        @media (max-width: 640px) {
            font-size: var(--text-lg);
            line-height: var(--text-lg--line-height);
            padding-inline: calc(var(--spacing) * 8);
            padding-block: calc(var(--spacing) * 4);
        }
    `,
    auto: css`
        width: fit-content;
        padding: 0;
    `
}

export const getSizeStyles = ({size}) => sizeOptions[size] ?? sizeOptions['sm']