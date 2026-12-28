import { Zap ,CopyX, Lightbulb, Layers, BookOpenIcon} from "lucide-react"

const ProblemLearningNotes = ({details}) => {
  if(!(details.trigger||details.mistake||details.keyInsight||details.pattern||details.revisionNote)) return <></>
  return (
    
       <div className="bg-card border-t border-border px-2" >

      <h1 className="text-2xl mb-3 ">Problem Learning Notes</h1>
     <div className="flex flex-col gap-3">
                 {/* Trigger */}
          <div className="flex flex-col gap-1">
            <div className="flex gap-1 items-center">
            <Zap className=" size-4 text-yellow-600"/> <h2 className="font-semibold ">Trigger </h2>
          </div>
          <p className="text-muted text-sm">{details.trigger}</p>
          </div>

          {/* Mistakes */}
          <div className="flex flex-col gap-1">
            <div className="flex gap-1 items-center">
            <CopyX  className="size-4 text-red-600"/><h2 className="font-semibold ">Mistake </h2>
          </div>
          <p className="text-muted text-sm">{details.mistake}</p>
          </div>
          {/* Key Insights */}
          <div className="flex flex-col gap-1">
            <div className="flex gap-1 items-center">
            <Lightbulb  className="size-4 text-yellow-600"/><h2 className="font-semibold ">Key Insights </h2>
          </div>
          <p className="text-muted text-sm">{details.keyInsight}</p>
          </div>
          {/* Pattern */}
          <div className="flex flex-col gap-1">
            <div className="flex gap-1 items-center">
        < Layers  className="size-4 text-blue-600"/><h2 className="font-semibold ">Pattern </h2>
          </div>
          <p className="text-muted text-sm">{details.pattern}</p>
          </div>
          {/* Revision Notes */}

           <div className="flex flex-col gap-1">
            <div className="flex gap-1 items-center">
          < BookOpenIcon  className="size-4 text-green-600"/><h2 className="font-semibold ">Revision Notes </h2>
          </div>
          <p className="text-muted text-sm">{details.revisionNote}</p>
          </div>
     </div>
    </div>
   
    


    // <div className="bg-card border-t border-border px-2" >

    //   <h1 className="text-2xl mb-3 ">Problem Learning Notes</h1>
    //  <div className="flex flex-col gap-3">
    //              {/* Trigger */}
    //       <div className="flex flex-col gap-1">
    //         <div className="flex gap-1 items-center">
    //         <Zap className=" size-4 text-yellow-600"/> <h2 className="font-semibold ">Trigger </h2>
    //       </div>
    //       <p className="text-muted text-sm">{details.trigger}</p>
    //       </div>

    //       {/* Mistakes */}
    //       <div className="flex flex-col gap-1">
    //         <div className="flex gap-1 items-center">
    //         <CopyX  className="size-4 text-red-600"/><h2 className="font-semibold ">Mistake </h2>
    //       </div>
    //       <p className="text-muted text-sm">{details.mistake}</p>
    //       </div>
    //       {/* Key Insights */}
    //       <div className="flex flex-col gap-1">
    //         <div className="flex gap-1 items-center">
    //         <Lightbulb  className="size-4 text-yellow-600"/><h2 className="font-semibold ">Key Insights </h2>
    //       </div>
    //       <p className="text-muted text-sm">{details.keyInsight}</p>
    //       </div>
    //       {/* Pattern */}
    //       <div className="flex flex-col gap-1">
    //         <div className="flex gap-1 items-center">
    //     < Layers  className="size-4 text-blue-600"/><h2 className="font-semibold ">Pattern </h2>
    //       </div>
    //       <p className="text-muted text-sm">{details.pattern}</p>
    //       </div>
    //       {/* Revision Notes */}

    //        <div className="flex flex-col gap-1">
    //         <div className="flex gap-1 items-center">
    //       < BookOpenIcon  className="size-4 text-green-600"/><h2 className="font-semibold ">Revision Notes </h2>
    //       </div>
    //       <p className="text-muted text-sm">{details.revisionNote}</p>
    //       </div>
    //  </div>
    // </div>
  )
}

export default ProblemLearningNotes
