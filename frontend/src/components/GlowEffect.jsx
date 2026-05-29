import React from 'react';

const GlowEffect = ({ top = '0px', left = '0px', right, bottom, color }) => {
  const style = {
    position: 'absolute',
    top,
    left,
    right,
    bottom,
    width: '450px',
    height: '450px',
    background: color ? `radial-gradient(circle, ${color} 0%, rgba(0,0,0,0) 70%)` : 'radial-gradient(circle, rgba(157, 91, 253, 0.12) 0%, rgba(16, 185, 129, 0.04) 50%, rgba(0,0,0,0) 70%)',
    borderRadius: '50%',
    pointerEvents: 'none',
    zIndex: 0,
    filter: 'blur(50px)',
  };

  return <div style={style} />;;
};

export default GlowEffect;
