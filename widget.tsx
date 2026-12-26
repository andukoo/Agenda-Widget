import {Widget,VStack,HStack,Text,Image,Button,Spacer} from "scripting"
import {load,view,midnight,Item} from "./data"
import {Choose,Check} from "./app_intents"

const ink={light:"#171717",dark:"#FAFAFA"},muted={light:"#767679",dark:"#AEAEB3"}
const paper={light:"#FFFFFF",dark:"#161618"},tile={light:"#F4F4F5",dark:"#272729"}
const red={light:"#DC462E",dark:"#FF745C"},clear="rgba(0,0,0,0)"
const round=(cornerRadius:number)=>({type:"rect" as const,cornerRadius})
const md=(d:Date)=>(d.getMonth()+1)+"/"+d.getDate()
const time=(d:Date)=>[d.getHours(),d.getMinutes()].map(x=>String(x).padStart(2,"0")).join(":")
async function main(){
 const d=await load(),small=Widget.family==="systemSmall",large=Widget.family==="systemLarge"
 const todo=/待办|提醒|todo|reminder|^2$/i.test(Widget.parameter||"")
 const slot="agenda."+Widget.family+"."+midnight(d.now)
 const {today,selected,days,on,events,tasks}=view(d,small?0:Number(Storage.get(slot)))
 const {width:w,height:h}=Widget.displaySize
 const p=small?12:large?14:11,W=w-2*p,H=h-2*p
 const gap=large?9:6,top=large?73:38
 const width=small||large?W:(W-gap)/2,height=small?H:large?(H-top-2*gap)/2:H-top-gap
 const count=small?(h>=169?6:5):large?(height>=115?4:3):3
 const inset=small?0:large?10:8,row=(height-2*inset)/(count+1)
 const f=Math.min(large?14:13,row*.71,width*.086)
 const remain=tasks.filter(r=>!r.done).length
 const date=new Date(selected||today)
 const failed=Date.now()-Number(Storage.get("agenda.error")||0)<300000
 function strip(){
  const space=large?4:3,cell=(W-7*space)/8
  return <HStack spacing={space}>{days.map(t=>{
   const day=new Date(t),a=on(t),n=a.tasks.filter(r=>!r.done).length,m=a.events.length
   const active=t===(selected||today),color=active?paper:t===today?red:ink
   return <Button key={String(t)} buttonStyle="plain" intent={Choose({slot,date:selected===t?0:t})}>
    <VStack spacing={large?2:3} frame={{width:cell,height:large?48:24}} background={large?(active?ink:tile):selected===t?tile:clear} clipShape={round(8)}>
     {large?<Text font={10} foregroundStyle={active?paper:muted}>{"日一二三四五六"[day.getDay()]}</Text>:null}
     <Text font={large?15:11} fontWeight={active?"bold":"medium"} foregroundStyle={large?color:active||t===today?red:muted}>{String(day.getDate())}</Text>
     <HStack spacing={large?2:1} frame={{width:cell-4,height:4}} background={large?clear:{light:"#EAEAEC",dark:"#38383B"}} clipShape={round(2)}>
      {Array.from({length:Math.min(4,n+m)},(_,i)=><Text key={String(i)} font={1} frame={{width:large?4:(cell-7)/4,height:4}} background={i<n?red:large&&active?paper:muted} clipShape={round(2)}> </Text>)}
     </HStack>
    </VStack>
   </Button>
  })}</HStack>
 }
 function line(x:Item,isTask:boolean){
  const at=new Date(x.t),day=midnight(at),late=isTask&&!x.done&&!!x.t&&(x.all?day<today:x.t<+d.now)
  const clock=x.all?"全天":time(at)
  const label=!x.t?"无日期":late?"逾期":selected||day===today?clock:md(at)+(large?"  "+clock:"")
  const body=<HStack spacing={5} frame={{width:width-2*inset,height:row}}>
    {isTask?<Image systemName={x.done?"checkmark.circle.fill":"circle"} foregroundStyle={x.done?red:muted} font={f+1}/>:<Text font={f-2} foregroundStyle={red}>●</Text>}
    {!isTask?<Text font={f*.85} foregroundStyle={muted} lineLimit={1}>{label}</Text>:null}
    <Text font={f} fontWeight="medium" foregroundStyle={x.done?muted:ink} strikethrough={x.done?"#96969A":undefined} lineLimit={1}>{x.title}</Text>
    <Spacer minLength={0}/>
    {isTask?<Text font={f*.82} foregroundStyle={late?red:muted} lineLimit={1} layoutPriority={1}>{label}</Text>:null}
   </HStack>
  return isTask?<Button buttonStyle="plain" intent={Check({id:x.id!,t:x.t,done:!x.done})}>{body}</Button>:body
 }
 function section(isTask:boolean){
  const list=isTask?tasks:events,err=isTask?d.tc:d.ec
  const name=(selected?"":"近期")+(isTask?"待办":"日程")
  return <VStack spacing={0} frame={{width,height}} background={small?paper:tile} clipShape={round(12)}>
   <HStack spacing={3} frame={{width:width-2*inset,height:row}}>
    <Text font={small?15:f*.9} fontWeight="semibold" foregroundStyle={small?ink:muted}>{name}</Text>
    <Spacer minLength={0}/>
    <Text font={f*.82} foregroundStyle={isTask&&failed?red:muted}>{err?"未读取":isTask?failed?"保存失败":"剩 "+remain+" 项":events.length+" 项"}</Text>
   </HStack>
   {Array.from({length:count},(_,i)=>list[i]?line(list[i],isTask):<HStack frame={{width:width-2*inset,height:row}}>
    <Text font={f*.9} foregroundStyle={muted}>{i===0?err?"打开脚本检查权限":isTask?"暂无待办":"暂无日程":" "}</Text><Spacer/>
   </HStack>)}
  </VStack>
 }
 const header=<HStack frame={{width:W,height:large?21:14}}>
  <Text font={large?17:11} fontWeight="semibold" foregroundStyle={ink}>{selected?md(date)+" 周"+"日一二三四五六"[date.getDay()]:large?"近期":md(date)+"  周"+"日一二三四五六"[date.getDay()]}</Text>
  <Spacer/>
  <Text font={large?11:10} foregroundStyle={muted}>{selected?"再点日期返回近期":"日程 "+events.length+"   ·   待办 "+remain}</Text>
 </HStack>
 const content=<VStack spacing={gap} frame={{width:w,height:h}} widgetBackground={paper}>
  {small?section(todo):<VStack spacing={gap}>
   <VStack spacing={large?4:0} frame={{width:W,height:top}}>{header}{strip()}</VStack>
   {large?section(false):<HStack spacing={gap}>{section(false)}{section(true)}</HStack>}
   {large?section(true):null}
  </VStack>}
 </VStack>
 Widget.present(content,{policy:"after",date:new Date(Math.min(Date.now()+900000,midnight(d.now,1)))})
}
main()
