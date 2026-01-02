function PostComponent({name,subtitle,time,maincontent}){
    return(
      <div style={{width:"500px" , backgroundColor:"white",padding:"10px",borderRadius:"10px"}}>
      <div style={{display:"flex"}}>
        <img src="https://media.licdn.com/dms/image/v2/D4D03AQH5cCRa6BppOw/profile-displayphoto-shrink_100_100/B4DZT.9hS4HwAY-/0/1739444329053?e=1768435200&v=beta&t=hUy4DN4D-gnAnhw-GrhbL3DuyR9xJK5OvAyydBgh1MU" 
        style={{height:"30px", width:"30px", borderRadius:"15px"}}/> 
        <div style={{marginLeft:"10px"}}>
          <div>{name}</div>
          <div style={{fontSize:"12px", color:"gray"}}>
            {subtitle}
          </div>
          {time!=undefined?
          <div style={{display:"flex"}}>
          <div style={{fontSize:"12px", color:"gray"}}>{time}</div>
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSO3DecjdwtlxMi4r9QAczZFPv7GfSzCwY-Cg&s"  style={{height:"12px", marginLeft:"5px"}}/>
          </div>
          :null}
        </div>
      </div>
        <div>
          <b>{maincontent}</b>
        </div>
      </div>
    )
  }


export default PostComponent;