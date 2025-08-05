import { useRef, useEffect, useState, useCallback } from 'react';
import { ActionButton, ActionsWrapper, DottedActionsStyled } from '@/components/UI/DottedActions/DottedActions.styled';
import Button from '@/components/UI/Button/Button';
import DotesIcon from '@/public/icons/dotes.svg';

const DottedActions = ({ actions }) => {
    const [showActions, setShowActions] = useState(false);
    const wrapperRef = useRef(null);

    const handleActionsVisibilityChange = useCallback(() => {
        setShowActions(!showActions);
    }, [showActions]);

    const handleActionClick = useCallback((action) => {
        action.click?.();
        setShowActions(false);
    }, []);

    useEffect(() => {
        const handleOutsideClick = (e) => {
            if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
                setShowActions(false);
            }
        };

        document.addEventListener('click', handleOutsideClick);

        return () => document.removeEventListener('click', handleOutsideClick);
    }, []);

    return (
        <DottedActionsStyled ref={wrapperRef}>
            <Button variant="none" size="auto" onClick={handleActionsVisibilityChange}>
                <DotesIcon />
            </Button>

            {showActions && (
                <ActionsWrapper>
                    {actions.map((action, index) => (
                        <ActionButton
                            key={index}
                            onClick={() => handleActionClick(action)}
                            disabled={action.disabled || false}
                            $danger={action.danger || false}
                        >
                            {action.icon ?? null}
                            {action.label}
                        </ActionButton>
                    ))}
                </ActionsWrapper>
            )}
        </DottedActionsStyled>
    );
};

export default DottedActions;
