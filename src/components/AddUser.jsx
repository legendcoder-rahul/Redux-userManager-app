
const AddUser = () => {
  return (
    <div>
      <h1>User Manager App</h1>
        <div>
            <form>
                <div className="input">
                <input type="text" placeholder='Enter Name' />
                <input type="email" placeholder='Enter Email' />
                <input type="text" placeholder='Enter City' />
                <input type="text" placeholder='Enter Image Url' />
                </div>
                <button>submit</button>
            </form>
        </div>
    </div>
  )
}

export default AddUser
