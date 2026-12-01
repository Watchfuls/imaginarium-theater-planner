import type {HTMLAttributes} from 'react';

// A selection surface can contain a separate build-guide link without nesting
// an anchor inside a native button. Guide clicks do not change the selection.
export function CharacterControl({disabled=false,type:_type,onClick,onKeyDown,className='',tabIndex,...props}:HTMLAttributes<HTMLDivElement>&{disabled?:boolean;type?:string}){
  return <div {...props} className={`character-control ${className}`} role={props.role??'button'} aria-disabled={disabled||undefined} tabIndex={disabled?-1:tabIndex??0} onClick={event=>{if(!disabled)onClick?.(event);}} onKeyDown={event=>{onKeyDown?.(event);if(!event.defaultPrevented&&!disabled&&event.target===event.currentTarget&&(event.key==='Enter'||event.key===' ')){event.preventDefault();event.currentTarget.click();}}}/>;
}

