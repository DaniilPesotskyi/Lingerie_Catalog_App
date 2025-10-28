import styled, {css} from "styled-components";

import {Link} from "react-router-dom";

export const StyledWrap = styled(Link)`
    display: block;

    padding: 10px;

    border: 1px solid var(--separator-color);
    border-radius: var(--border-radius);
    background-color: var(--secondary-bg-color);
`

export const StyledHeading = styled.div`
    display: flex;
    align-items: center;
    gap: 10px;
`

export const StyledImage = styled.img`
    width: 100px;
    height: auto;

    border-radius: var(--border-radius);
`

export const NoImageStub = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;

    width: 100px;
    height: 75px;
`

export const StyledTitle = styled.p`
    margin-bottom: 15px;
    font-size: 14px;
    line-height: 90%;
    color: var(--secondary-text-color);
`

export const StyledArticle = styled.h3`
    font-size: 19px;
    font-weight: 500;

    @media screen and (min-width: 1200px) {
        font-size: 22px;
    }
`

export const StyledColorsList = styled.ul`
    display: flex;
    gap: 5px;
`

export const StyledColorItem = styled.li`
    width: 15px;
    height: 15px;

    border: 1px solid var(--separator-color);
    border-radius: var(--border-radius);
`

export const designsListStyles = css`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 5px;
    
    margin-top: 10px;
`

export const StyledDesignItem = styled.li<{active: boolean}>`
    padding: 3px 5px;

    border: 1px solid var(--separator-color);
    border-radius: var(--border-radius);
    background-color: var(--bg-color);

    font-size: 14px;
    color: var(--secondary-text-color);
    
    ${({active}) => active && css`
        border: 1px solid var(--selected-item-color);
        background-color: var(--selected-item-bg-color);
        
        color: var(--selected-item-color);
    `}
`

export const StyledPrices = styled.ul`
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;

    height: 65px;
    margin-top: 10px;

    border-radius: var(--border-radius);
    background-color: var(--bg-color);
`

export const StyledPriceItem = styled.li`
    position: relative;
    
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
`

export const StyledPriceLabel = styled.h4`
    font-size: 12px;
    font-weight: 400;
`

export const StyledPriceValue = styled.p<{discount?: boolean}>`
    font-size: 16px;
    font-weight: 500;

    ${({discount}) => discount && css`
        color: var(--discount-color);
    `}
`

export const StyledBeforePriceValue = styled.span`
    position: absolute;
    bottom: 3px;
    right: 50%;

    transform: translateX(50%);

    font-size: 14px;
    text-decoration-line: line-through;
    color: var(--secondary-text-color);
`