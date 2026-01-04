const Button = ({ text, onClick }) => {
  // Determine button class based on type
  const getButtonClass = () => {
    if (text === '=') return 'equals';
    if (text === 'C') return 'clear';
    if (['+', '-', '*', '/'].includes(text)) return 'operator';
    if (['%', '⌫'].includes(text)) return 'function';
    if (text === '0') return 'zero';
    return '';
  };

  return (
    <button 
      className={getButtonClass()} 
      onClick={() => onClick(text)}
    >
      {text}
    </button>
  )
}

export default Button
