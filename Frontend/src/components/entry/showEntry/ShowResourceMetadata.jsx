// import { SquareArrowOutUpRight } from 'lucide-react';

const ShowResourceMetadata = ({entry}) => {
    console.log(entry.resourceDetails)
    const renderField=(key ,value)=>{
        
     return (
            
             <div className='flex-col sm:items-center sm:'>
                <p className='text-muted text-xs'>{key} :  </p>
                {key==='Url'?
                <a href={value} target="_blank" rel="noopener noreferrer" className="text-blue-700">{value}</a>
                :
                <p className={`text text-sm `}> {key=='Resource Type'?value.toUpperCase():value}</p>}
             </div>
     )
  }
//  const formatDate = (date) => {
//   const d = new Date(date);

//   const day = String(d.getDate()).padStart(2, "0");
//   const month = d.toLocaleString("en-US", { month: "long" });
//   const year = String(d.getFullYear());

//   const time = d.toLocaleString("en-US", {
//     hour: "2-digit",
//     minute: "2-digit",
//     hour12: true,
//   });

//   return `${day} ${month} ${year} at ${time}`;
//  };
  const arr=[
    {key:'Url',value:entry.resourceDetails.url},
    {key:'Platform',value:entry.resourceDetails.platform},
    {key:'Resource Type',value:entry.resourceDetails.resourceType},
   
  ]
  return (
    <div>
        <hr className='border-border mb-3' />
         <div className='grid grid-cols-1 lg:grid-cols-2 gap-6'>
            {
            //  Object.entries(entry.problemDetails)
            arr.map((item)=>{
                if(!item.value)return ;
               return renderField(item.key,item.value);
            })}
    </div>
            {/* {
                entry.problemDetails.problemUrl&& 
               (<a
                 href={entry.problemDetails.problemUrl}
                 target="_blank"
                 rel="noopener noreferrer"
                 className="mt-4 inline-flex max-w-full items-center gap-2 text-primary"
               >
                 <SquareArrowOutUpRight size={16} className="shrink-0" />
                 <span>Go to resource</span>
                 
               </a>)
            } */}
    </div>
   
  )
}

export default ShowResourceMetadata
