import React from 'react'

function List() {
    const names = ['henok', 'Melese', 'habtamu', 'yeshiwas']
    return (
        <div className='flex  gap-3'>
            {names.map((name, index) => (<h1 key={index}>{name}</h1>))
            }
        </div>
    )
}

export default List
