"use client";

import {useCallback,useEffect,useId,useRef,useState} from "react";
import type {CSSProperties,KeyboardEvent} from "react";
import {createPortal} from "react-dom";
import {Check,ChevronDown} from "lucide-react";

type Option={value:string;label:string};
type Props={value:string;onChange:(value:string)=>void;options:Option[];label:string};
type Placement={top:number;left:number;width:number;maxHeight:number};
export default function Select({value,onChange,options,label}:Props){
  const [open,setOpen]=useState(false);
  const [active,setActive]=useState(0);
  const [placement,setPlacement]=useState<Placement|null>(null);
  const [portal,setPortal]=useState<HTMLElement|null>(null);
  const trigger=useRef<HTMLButtonElement>(null);
  const menu=useRef<HTMLDivElement>(null);
  const listId=useId();
  const selected=Math.max(0,options.findIndex(option=>option.value===value));
  const position=useCallback(()=>{
    const el=trigger.current;if(!el)return;
    const r=el.getBoundingClientRect();
    const parent=el.closest("dialog");
    const bounds=parent?.getBoundingClientRect();
    const topBound=Math.max(8,bounds?.top??8),bottomBound=Math.min(window.innerHeight-8,bounds?.bottom??window.innerHeight-8);
    const desired=Math.min(options.length*44+12,264);
    const below=Math.max(0,bottomBound-r.bottom-8),above=Math.max(0,r.top-topBound-8);
    const upward=below<desired&&above>below;
    const available=upward?above:below;
    const height=Math.min(desired,available);
    const width=Math.min(r.width,window.innerWidth-16);
    setPlacement({top:upward?r.top-8-height:r.bottom+8,left:Math.max(8,Math.min(r.left,window.innerWidth-width-8)),width,maxHeight:height});
  },[options.length]);
  function show(index=selected){setPortal(trigger.current?.closest("dialog")||document.body);setActive(index);position();setOpen(true)}
  useEffect(()=>{if(!open)return;const reposition=()=>position();const outside=(event:PointerEvent)=>{const target=event.target as Node;if(!trigger.current?.contains(target)&&!menu.current?.contains(target))setOpen(false)};window.addEventListener("resize",reposition);document.addEventListener("scroll",reposition,true);document.addEventListener("pointerdown",outside);return()=>{window.removeEventListener("resize",reposition);document.removeEventListener("scroll",reposition,true);document.removeEventListener("pointerdown",outside)}},[open,position]);
  useEffect(()=>{if(open)menu.current?.querySelector<HTMLElement>(`[data-index="${active}"]`)?.scrollIntoView({block:"nearest"})},[active,open]);
  function keyDown(event:KeyboardEvent<HTMLButtonElement>){
    if(event.key==="Escape"&&open){event.preventDefault();event.stopPropagation();setOpen(false);return}
    if(["ArrowDown","ArrowUp","Home","End"].includes(event.key)){event.preventDefault();if(!open){show(event.key==="End"?options.length-1:event.key==="Home"?0:selected);return}setActive(index=>event.key==="Home"?0:event.key==="End"?options.length-1:event.key==="ArrowDown"?Math.min(index+1,options.length-1):Math.max(index-1,0));return}
    if((event.key==="Enter"||event.key===" ")&&open){event.preventDefault();if(options[active])onChange(options[active].value);setOpen(false)}
  }
  const style:CSSProperties|undefined=placement?{top:placement.top,left:placement.left,width:placement.width,maxHeight:placement.maxHeight}:undefined;
  return <div className="custom-select"><button ref={trigger} type="button" className="select-trigger" role="combobox" aria-label={label} aria-expanded={open} aria-controls={open?listId:undefined} aria-activedescendant={open?`${listId}-${active}`:undefined} aria-haspopup="listbox" onKeyDown={keyDown} onClick={()=>open?setOpen(false):show()}><span>{options[selected]?.label}</span><ChevronDown size={18} className={open?"select-chevron open":"select-chevron"} aria-hidden="true"/></button>
    {open&&portal&&placement&&createPortal(<div ref={menu} id={listId} role="listbox" aria-label={label} className="select-menu" style={style}>{options.map((option,index)=><div id={`${listId}-${index}`} role="option" aria-selected={option.value===value} data-index={index} key={option.value} className={index===active?"select-option active":"select-option"} onPointerMove={()=>setActive(index)} onClick={()=>{onChange(option.value);setOpen(false);trigger.current?.focus()}}><span>{option.label}</span>{option.value===value&&<Check size={16} aria-hidden="true"/>}</div>)}</div>,portal)}
  </div>;
}
