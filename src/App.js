import './App.css';
import Card from './Components/Card/Card';

function App() {
   const data =[
    {
      title:'Physical Health',
      color:'#22356F'
    },
    {
      title:'Mental Health',
      color:'#0052C1'
    },
    {
      title:'Nutrition',
      color:null,
      img:''
    },
    {
      title:'Gymnastics',
      color:'#62D0DF'
    }
  ]
  return (
    <div className="App">
      {
        data.map((item) =>{
          return <Card title={item.title} color={item.color} img={item.img}/>
        })
      }

    </div>
  );
}

export default App;
