import React, { useState } from 'react';

function AddTwoNumbers() {
    const [num1, setNum1] = useState('');
    const [num2, setNum2] = useState('');
    const [sum, setSum] = useState(null);
    const [error, setError] = useState('');

    const handleAddition = () => {
        const parsedNum1 = parseFloat(num1);
        const parsedNum2 = parseFloat(num2);

if (isNaN(parsedNum1) || isNaN(parsedNum2)) {
  setError('Please enter valid numbers');
  setSum(null);
  return;
}

setError('');
setSum(parsedNum1 + parsedNum2);

    };

    return (
        <div style={{ padding: '20px', maxWidth: '300px', margin: '0 auto' }}> <h2>Add Two Numbers</h2> <div>
            <input
                type="text"
                placeholder="Enter first number"
                value={num1}
                onChange={(e) => setNum1(e.target.value)}
                style={{ marginBottom: '10px', width: '100%' }}
            /> </div> <div>
            <input
                type="text"
                placeholder="Enter second number"
                value={num2}
                onChange={(e) => setNum2(e.target.value)}
                style={{ marginBottom: '10px', width: '100%' }}
            /> </div>
            <button onClick={handleAddition} style={{ width: '100%' }}>
                Add </button>
            {error && <div style={{ color: 'red', marginTop: '10px' }}>{error}</div>}
            {sum !== null && !error && (
                <div style={{ marginTop: '20px' }}> <strong>Sum: {sum}</strong> </div>
            )} </div>
    );
}

export default AddTwoNumbers;
