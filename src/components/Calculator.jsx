import { useState } from 'react'
import Button from './Button'

const Calculator = () => {
  const [value, setValue] = useState('')

  const handleClick = (text) => {
    if (text === 'C') {
      setValue('')
    } else if (text === '⌫') {
      setValue(value.slice(0, -1))
    } else if (text === '=') {
      try {
        setValue(eval(value).toString())
      } catch {
        setValue('Error')
      }
    } else if (text === '%') {
      try {
        setValue((parseFloat(value) / 100).toString())
      } catch {
        setValue('Error')
      }
    } else {
      setValue(value + text)
    }
  }

  return (
    <div className="calculator">
      <input type="text" value={value} readOnly placeholder="0" />

      <div className="buttons">
        {['C','⌫','%','/',
          '7','8','9','*',
          '4','5','6','-',
          '1','2','3','+',
          '0','.','='].map((btn) => (
          <Button key={btn} text={btn} onClick={handleClick} />
        ))}
      </div>
    </div>
  )
}

export default Calculator
