import {Navigation,NavigationStack,VStack,Text,Button,Widget,Script} from "scripting"
import {load,Data,view} from "./data"
function Home({data}:{data:Data}){
 const dismiss=Navigation.useDismiss(),v=view(data,0)
 return <NavigationStack><VStack spacing={18} padding={20} navigationTitle="日程与待办" toolbar={{cancellationAction:<Button title="关闭" action={dismiss}/>}}>
  <Text font="headline">{data.ec?"请允许访问日历":"近 31 天日程 · "+v.events.length+" 项"}</Text>
  <Text font="headline">{data.tc?"请允许访问提醒事项":"未完成待办 · "+v.tasks.filter(x=>!x.done).length+" 项"}</Text>
  <Text>添加两个 Scripting 小号组件，选择本脚本。参数分别填写「日程」和「待办」。</Text>
  <Text>中号和大号点日期查看当天，再点一次返回近期。点待办行会同步修改系统提醒事项。</Text>
  <Text foregroundStyle="secondary" font="caption">日程与待办  1.0.0</Text>
 </VStack></NavigationStack>
}
async function main(){
 const data=await load()
 await Widget.reloadAll()
 await Navigation.present({element:<Home data={data}/>})
 Script.exit()
}
main()
