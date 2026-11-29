"use client";

import {useEffect,useId,useRef} from "react";
import type {ReactNode} from "react";
import {X} from "lucide-react";

export default function AdminDialog({title,children,onClose}:{title:string;children:ReactNode;onClose:()=>void}) {
  const ref=useRef<HTMLDialogElement>(null);
  const headingId=useId();
  useEffect(()=>{
    const dialog=ref.current;
    const previousOverflow=document.body.style.overflow;
    const previousFocus=document.activeElement instanceof HTMLElement?document.activeElement:null;
    document.body.style.overflow="hidden";
    dialog?.showModal();
    return ()=>{dialog?.close();document.body.style.overflow=previousOverflow;previousFocus?.focus()};
  },[]);
  return <dialog ref={ref} className="admin-dialog" aria-labelledby={headingId} onCancel={event=>{event.preventDefault();onClose()}}>
    <div className="dialoghead"><h2 id={headingId}>{title}</h2><button type="button" className="iconbutton" aria-label="Cerrar" onClick={onClose}><X size={20}/></button></div>
    {children}
  </dialog>;
}
