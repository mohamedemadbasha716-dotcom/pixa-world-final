'use client';
import {createPortal} from 'react-dom';
import {useEffect,useState,type ReactNode} from 'react';

/** The stage action footer. Portalled to document.body so its fixed positioning is measured
 *  against the viewport, never against a transformed ancestor inside the lesson tree. */
export default function StageFooter({children}:{children:ReactNode}){
  const [mounted,setMounted]=useState(false);
  useEffect(()=>setMounted(true),[]);
  const body=<div className="write-actions stage-footer">{children}</div>;
  if(!mounted) return body;
  return createPortal(body,document.body);
}
