import React from 'react'

const Footer = ({entry}) => {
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
  return (
    <div className='flex px-2 py-1 pb-3 max-sm:gap-2 max-sm:flex-col justify-between'>
        <div className="flex flex-col">
            <p className='text-muted text-sm'> created at</p>
            <p className='text-sm'>{formatDate(entry.createdAt)}</p>
        </div>
        <div className="flex flex-col">
            <p className='text-muted text-sm'> updated at</p>
            <p className='text-sm'>{formatDate(entry.updatedAt)}</p>
        </div>
      
    </div>
  )
}

export default Footer
