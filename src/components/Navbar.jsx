import React from 'react';
import styled from 'styled-components';

const Bar = styled.nav`
  padding: 1rem 2rem;
  background: ${({ theme }) => theme.bgCard};
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Links = styled.div`
  & > a {
    margin-right: 1.25rem;
    color: ${({ theme }) => theme.text};
    text-decoration: none;
    font-size: 1.125rem;

    &:hover {
      text-decoration: underline;
    }
  }
`;

const ThemeToggle = styled.button`
  padding: 0.5rem 0.75rem;
  background: ${({ theme }) => theme.controlBg};
  color: ${({ theme }) => theme.controlFg};
  border: none;
  border-radius: 4px;
  cursor: pointer;
`;

export default function Navbar({ themeName, onToggleTheme }) {
    return (
        <Bar>
            <Links>
                <a href="#">Home</a>
                <a href="#">Library</a>
                <a href="#">Settings</a>
            </Links>
            <ThemeToggle onClick={onToggleTheme}>
                {themeName === 'dark' ? 'Light Mode' : 'Dark Mode'}
            </ThemeToggle>
        </Bar>
    );
}
