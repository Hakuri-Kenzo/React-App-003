import styled from 'styled-components';

const Button = styled.button`
    color: ${props => props.primary ? 'white' : 'black'};
    font=size: 16px;
    background: ${props => props.primary ? 'none' : '1px solid grey'};
    padding: 10px 15px;
    border-radius: 5px;
    background-color: ${props => props.primary ? 'blue' : 'lightgrey'};
    margin: 5px;
    cursor: pointer;
    `;

    export default Button;
