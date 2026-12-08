import React from 'react';
import PropTypes from 'prop-types';
import { useNavigate } from 'react-router-dom';

const LinkButton = (props) => {
  const {
    to,
    onClick,
    ...rest
  } = props
  const navigate = useNavigate();
  return (
    <button
      {...rest}
      onClick={(event) => {
        onClick && onClick(event)
        navigate(to)
      }}
    />
  )
};

LinkButton.propTypes = {
  to: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired
};

export default LinkButton;
