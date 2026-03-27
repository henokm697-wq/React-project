import React from 'react'

function AddTwonumber() {
    const x= -0.8;
    if(x>0){
  return (
    <div>
      <h2>the number:{x} is posetive</h2>
    </div>
  )
    }
    else if(x<0){
       return (
    <div>
      <h2>the number:{x} is negative</h2>
    </div>
  )  
    }
    else{
 return (
    <div>
      <h2>the number:{x} is zero </h2>
    </div>
  )
}
}

export default AddTwonumber
