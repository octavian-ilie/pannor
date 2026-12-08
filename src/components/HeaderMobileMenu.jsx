import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { mobileGroups } from './mobileGroups';

let contentHeight;

const Container = styled.div`
  overflow: hidden;
  width: 100%;
  flex-direction: column;
  background-color: #fff;
  display: flex;

  ${({ $open }) => $open
    ? `max-height: ${contentHeight ? `${contentHeight}px` : `auto`}; transition: max-height 0.3s ease;` 
    : `max-height: 0; transition: max-height 0.2s cubic-bezier(1, 1, 1, 1);`
  };
`;

const Wrapper = styled.div`
  width: 1170px;
  align-self: center;
  padding: 2rem 0;
  display: flex;
  flex-direction: row;
  flex-wrap: nowrap;
  justify-content: space-between;
  border-top: 1px solid #dbdbdb;
`;

const MenuBox = styled.div`
  width: 22%;
  height: auto;
  display: flex;
  flex-direction: column;
`;

const MenuTitle = styled.div`
  font-family: var(--pannor-regular);
  color: var(--main);
  font-size: 1.6rem;
  margin-bottom: 1rem;
`;

const Go = styled(Link)`
  color: var(--main);
  width: 100%;
  display: inline-flex;
  text-decoration: none;
  margin-bottom: 0.5rem;
  transition: all 0.2s ease;

  &:hover {
    color: var(--pannor);
  }
`;

function HeaderMobileMenu({ open }) {
  const content = useRef();
  const [continut, setContinut] = useState(content);

  contentHeight = continut.scrollHeight;

  return (
    <Container $open={open} ref={setContinut}>
      <Wrapper>
        {mobileGroups.map(({ title, links }) => (
          <MenuBox key={title}>
            <MenuTitle>{title}</MenuTitle>
            {links.map(([label, path]) => <Go key={path} to={path}>{label}</Go>)}
          </MenuBox>
        ))}
      </Wrapper>
    </Container>
  )
}

export default HeaderMobileMenu;
