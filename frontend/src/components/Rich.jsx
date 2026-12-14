import React from 'react'

// Renders a string where **word** is highlighted. Everything else is plain text.
const Rich = ({ text, emClass = 'strong' }) => {
  const parts = text.split('**')
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? <span key={i} className={emClass}>{part}</span> : <React.Fragment key={i}>{part}</React.Fragment>
      )}
    </>
  )
}

export default Rich
