import React from 'react';

function Lists() {
    const country = ['Ethiopia', 'Sudan', 'Kenya', 'Japan', 'China', 'China',]
    const number = [3, 4, 5, 6, 7];
    const doubled = number.map(num => num * 2);
    console.log(number)
    console.log(doubled)
    return (
        <div className='text-center'>

            {/* <li>{country[0]}</li>
            <li>{country[1]}</li>
            <li>{country[2]}</li> */}
            <h1>countries</h1>
            <ul>
                {
                    country.map((name, x) => (<h1><li key={x}>{name}</li></h1>))

                }
            </ul>
        </div >
    )
}

export default Lists
