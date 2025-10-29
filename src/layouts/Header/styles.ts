import styled, {css} from "styled-components";

export const StyledHeader = styled.h1`
    position: fixed;
    top: 0;
    left: 0;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 10px 10px;
    
    font-size: 26px;
    z-index: 2;
    background-color: var(--bg-color);
    width:100%;
`

export const filterButtonCustomStyles = css`
    top: 15px;
    right: 10px;

    width: fit-content;


`