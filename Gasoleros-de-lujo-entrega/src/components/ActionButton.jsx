import styled from "styled-components";
export const ActionButton = styled.button`
  border: 0;
  border-radius: 7px;
  padding: 10px 16px;
  color: #fff;
  background: ${props => props.$danger ? "#a93630" : "#123b5d"};
  font-weight: 700;
  transition: opacity .2s, transform .2s;
  &:hover { opacity: .9; transform: translateY(-1px); }
  &:focus-visible { outline: 3px solid #e8a14c; outline-offset: 3px; }
  &:disabled { opacity: .55; cursor: not-allowed; }
`;
