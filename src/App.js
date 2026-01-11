//Class API
//类组件基础结构
//类组件就是通过JSX中的类来组织组件的代码

//1.通过类属性state定义状态数据
//2.通过setState方法来修改状态的数据
//3.通过render来写UI模板（JSX语法一致）

import {Component} from "react"

class Counter extends Component{
//编写组件的逻辑代码
//1.状态变量  2,事件回调  3，UI（JSX）

//定义状态变量
state={
  count:0
}

//2.定义事件回调修改状态数据
setCount=()=>{
  //修改状态数据
  this.setState({
    count:this.state.count+1
  })
}

 render(){
  return <button onClick={this.setCount}>{this.state.count}</button>
 }
}

function App(){
  return(
    <>
   <Counter/>
    </>
  )
}

export default App