import React from 'react'

const UserList = () => {
  return (
    <div>
      <button>Fetch Data</button>
      <div>
        <h2>User-Card</h2>
        <div className='card'>
            <img src="https://plus.unsplash.com/premium_photo-1666739087569-eec71efac750?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8M2QlMjBiZ3xlbnwwfHwwfHx8MA%3D%3D" alt="" />
            <div className='detail'>
                <p>Name : Rahul</p>
                <p>Email : Rahul251035@gmail.com</p>
                <p>City : Delhi</p>
            </div>
        </div>
      </div>

    </div>
  )
}

export default UserList
