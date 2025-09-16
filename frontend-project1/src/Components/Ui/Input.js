import React from 'react';
const Input = ({ value, onChange, placeholder='', name, type='text', className='' }) => (
  <input name={name} type={type} value={value||''} onChange={onChange} placeholder={placeholder} className={className} />
);
export default Input;