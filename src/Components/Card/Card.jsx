import React from 'react'
import './Card.css'

function Card({title,color,img}) {
 
  // return (
  //   <div className='Card' style={{backgroundColor:data.color}}>
  //     <h1>{title}</h1>
  //   </div>

// 1 -метод метод if,else методу менен карточкаларды чыгаруу

// if(color){
//   return <div className='Card' style={{backgroundColor:color}}>
//       <h1>{title}</h1>
//     </div>
// }else{
//   return <div className='Card' style={{backgroundImage: `url(${img})`}}>
//   <h1>{title}</h1>
//   </div>
// }


// 2-метод карточкаларды  жана  бирооно сурот кошкону

// switch(color){
//   case null:
//     return (
//       <div className='Card' style={{backgroundImage: `url(${img})`}}>
// //   <h1>{title}</h1>
// //   </div>
//     );
//     default:
//      return(
//       <div className='Card' style={{backgroundColor:color}}>
//      <h1>{title}</h1>
//       </div>
//      )
// }



// 3-методу ретерн кылуу менен карточкаларды иштетуу жана сурот кошуу
// return(
//   <>
//   color 
//   ?
//   <div className='Card' style={{backgroundColor:color}}>
//     <h1>{title}</h1>
//   </div>
//   :
//   <div className='Card' style={{backgroundImage:`url(${img})`}}>
//     <h1>{title}</h1>
//   </div>
//   </>
// )



return <>
{
  color && <div className='Card' style={{backgroundColor:color}}>
     <h1>{title}</h1>
   </div>
}
{
  color ===null  && <div className='Card' style={{backgroundImage:`url(${img})`}}>
     <h1>{title}</h1>
   </div>
}
</>

}


export default Card
