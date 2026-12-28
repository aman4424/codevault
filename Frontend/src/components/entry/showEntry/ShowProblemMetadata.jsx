import { SquareArrowOutUpRight } from 'lucide-react';
const ShowProblemMetadata = ({entry}) => {
  const renderField=(key ,value)=>{
     return (
             <div key={key} className='flex-col sm:items-center sm:'>
                <p className='text-muted text-xs'>{key} :  </p>
                <p className='text text-sm'> {value}</p>
             </div>
     )
  }
 const formatDate = (date) => {
  const d = new Date(date);
  if (!Number.isFinite(d.getTime())) return null;

  const day = String(d.getDate()).padStart(2, "0");
  const month = d.toLocaleString("en-US", { month: "long" });
  const year = String(d.getFullYear());

  const time = d.toLocaleString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });

  return `${day} ${month} ${year} at ${time}`;
};
  const arr=[
    {key:'Platform',value:entry.problemDetails.platform},
    {key:'Problem ID',value:entry.problemDetails.key},
    {key:'Difficulty',value:entry.problemDetails.difficulty},
    {key:'Rating',value:entry.problemDetails.rating},
    {key:'Solution Language',value:entry.problemDetails.solutionLanguage},
    {key:'Solved at',value:formatDate(entry.problemDetails.solvedAt)},


    

  ]
  return (
    <div>
        <hr className='border-border mb-3' />
         <div className='grid grid-cols-2 lg:grid-cols-2 gap-6'>
        
            {
            
            //  Object.entries(entry.problemDetails)
            arr.map((item)=>{
                if(item.value===null||item.value===undefined||item.value==="")return null;
               return renderField(item.key,item.value);
            })}
    </div>
            {
                entry.problemDetails.problemUrl&& 
               (<a
                 href={entry.problemDetails.problemUrl}
                 target="_blank"
                 rel="noopener noreferrer"
                 className="mt-4 inline-flex max-w-full items-center gap-2 text-primary"
               >
                 <SquareArrowOutUpRight size={16} className="shrink-0" />
                 <span>Open Original Problem</span>
                 
               </a>)
            }
    </div>
   
  )
}

export default ShowProblemMetadata
