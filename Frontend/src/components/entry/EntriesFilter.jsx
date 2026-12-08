import React from 'react'
import { Filter } from 'lucide-react'
import { useState,useEffect } from 'react';
const EntriesFilter = ({setEntryQueryParams}) => {
  const [showSortingModal, setShowSortingModal] = useState(false);
       const [name, setName] = useState("All Entries");
       const handleChange=(value)=>{
           if(value=='all'){
               setName('All Entries');
               setEntryQueryParams(queryParams=>({
                   ...queryParams,
                   kind:""
               }))
           }
           else if(value=='note'){
               setName('Notes');
               setEntryQueryParams(queryParams=>({
                   ...queryParams,
                   kind:"note"
               }))
           }
           else if(value=='problem'){
               setName('Problems');
               setEntryQueryParams(queryParams=>({
                   ...queryParams,
                   kind:"problem"
               }))
           }
           else if(value=='resource'){
               setName('Resources');
               setEntryQueryParams(queryParams=>({
                   ...queryParams,
                   kind:"resource"
               }))
           }
           
           
       }
     return (
       <div>
           <button className={` h-6 flex rounded-2xl bg-card relative py-1 px-2 items-center border hover:cursor-pointer hover:shadow hover:shadow-primary`}
               onClick={()=>setShowSortingModal(prev=>!prev)}
           >
           <Filter className='h-full'/>
           <span className={`${name=='Notes'?" text-blue-500":name==='Problems'?" text-red-500":name=='Resources'?" text-green-500":""} max-sm:hidden`}> {name}</span>
           {
              showSortingModal&&
               <div className=' w-40 left-1 rounded-xl absolute bg-surface top-5 border-border '>
                   <ul>
                       <li onClick={()=>{handleChange('all')}} className='border-b border-border'>All Entries</li>
                       {/* <hr  /> */}
                       <li onClick={()=>{handleChange('note')}} className='border-b border-border' >Notes</li>
                       {/* <hr /> */}
                       <li onClick={()=>{handleChange('problem')}} className='border-b border-border'>Problems</li>
                       {/* <hr /> */}
                       <li onClick={()=>{handleChange('resource')}} className='border-b border-border'>Resources</li>
                       {/* <hr /> */}
                       
                       
                   </ul>
               </div>
           }
       </button>
       </div>
     )
}

export default EntriesFilter
