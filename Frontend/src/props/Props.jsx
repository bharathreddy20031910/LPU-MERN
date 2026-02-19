import React from "react";

class Props extends React.Component{
  render(){
    const {users , onFetch} = this.props
    return(
      <>
<button onClick={onFetch}>Load Users</button>
<ul>
  {
    users.map((user,index)=>{
return(
  <>
  <li key={user.id}>{user.name}</li>
  </>
)
    })
  }
</ul>
      </>
    )
  }
}

export default Props