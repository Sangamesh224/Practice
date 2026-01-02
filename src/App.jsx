import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import PostComponent from './PostComp'
import { ProfileComponent } from './ProfileComp'

function App() {
  const[postsData,setPostsData]=useState([{
    name:"Yogesh Sonkar",
    subtitle:"Python develope|web developer|ML enthusiast",
    time:"1d",
    maincontent:"The Top 6 AI Models Right Now | Strengths, Use-Cases & Trade-offs",
    key:crypto.randomUUID()
  },{ name:"Yogesh Sonkar",
    subtitle:"Python develope|web developer|ML enthusiast",
    time:"1d",
    key:crypto.randomUUID(),
    maincontent:"The Top 6 AI Models Right Now | Strengths, Use-Cases & Trade-offs"},
    { name:"Yogesh Sonkar",
      subtitle:"Python develope|web developer|ML enthusiast",
      key:crypto.randomUUID(),
      maincontent:"The Top 6 AI Models Right Now | Strengths, Use-Cases & Trade-offs"}])
  const[inputMsg,setInputMsg]=useState('')
      
  const Posts = postsData.map(posts=>(
      <div key={posts.key}> 
        <PostComponent 
        name={posts.name}
        subtitle={posts.subtitle}
        time={posts.time}
        maincontent={posts.maincontent}
        />
        <br></br>
      </div>) 
  )
  
  function getInputMsg(e){
    setInputMsg(e.target.value)
  }

  function addMessages(){
    setPostsData([...postsData,{
    name:"Yogesh Sonkar",
    subtitle:"Python develope|web developer|ML enthusiast",
    time:"1d",
    maincontent:inputMsg.trim(),
    key:crypto.randomUUID()
    }])

    setInputMsg('')
  }

  return (
  <div style={{height :"100vh",backgroundColor:"#f3f2ef",padding:"20px"}}>
    <input onChange={getInputMsg} placeholder='Enter the Main Content' size="30" style={{padding:"5px",borderRadius:"5px",border:"1px solid grey"}} value={inputMsg}/>
    <button onClick={addMessages} style={{padding:"5px",borderRadius:"5px",border:"1px solid grey"}}>Add post</button>
    <div className="App" style={{display:"flex",justifyContent:"center"}}>
      <div style={{marginRight:"10px"}}>
        <ProfileComponent/>
      </div>
      <div>
        {Posts}
      </div>
    </div>
  </div>
      

    )
}


export default App
