// import React from 'react'

// const getPages = (current, total) =>{
//     const pages = [];
//     if(total <= 5){
//         for (let i =1; i <= total; i++){
//             pages.push(i)
//         }
//     }else {
//         if(current <= 3) {
//             pages.push(1,2,3,'...', total)
//         } else if (current >= total-2){
//             pages.push(1,'...', total-2, total-1, total)
//         } else {
//             pages.push(1, '...', current-1, current, current+1, '...', total)
//         }
//     }
//     return pages;
// }

// const Pagination = ({page, pageHandler, dynamicPage}) => {
//   return (
//     <div className='mt-10 space-x-4'>
//         <button 
//         disabled={page===1} 
//         className={`${page === 1 ? "bg-red-400 cursor-not-allowed":"bg-red-500 cursor-pointer"} text-white px-3 py-1 rounded-md`}
//         onClick={()=>pageHandler(page - 1)}
//         >Prev</button>
//         {
//             getPages(page, dynamicPage)?.map((item, index) =>{
//                 return (
//                     <span key={index} 
//                     onClick={()=> typeof item === "number" && pageHandler(item)}
//                     className={`cursor-pointer ${item === page ? "font-bold text-red-600": "text-black"}`}
//                     >
//                         {item}
//                     </span>
//                 )
//             })
//         }
//         <button 
//         disabled={page===dynamicPage} 
//         className={`${page === dynamicPage ? "bg-red-400 cursor-not-allowed":"bg-red-500 cursor-pointer"} text-white px-3 py-1 rounded-md`}
//         onClick={()=>pageHandler(page + 1)}
//         >Next</button>
//     </div>
//   )
// }

// export default Pagination

import React from 'react';

const getPages = (current, total) => {
  const pages = [];
  
  if (total <= 5) {
    for (let i = 1; i <= total; i++) {
      pages.push(i);
    }
  } else {
    if (current <= 3) {
      pages.push(1, 2, 3, '...', total);
    } else if (current >= total - 2) {
      pages.push(1, '...', total - 2, total - 1, total);
    } else {
      pages.push(1, '...', current - 1, current, current + 1, '...', total);
    }
  }
  
  return pages;
};

const Pagination = ({ page, pageHandler, dynamicPage }) => {
  return (
    <div className="mt-10 flex items-center gap-2">
      
      {/* Prev Button */}
      <button
        disabled={page === 1}
        className={`px-3 py-1 rounded-md text-white font-semibold ${
          page === 1 ? 'bg-red-400 cursor-not-allowed' : 'bg-red-500 cursor-pointer hover:bg-red-600'
        }`}
        onClick={() => {
          if (page > 1) pageHandler(page - 1);
        }}
      >
        Prev
      </button>

      {/* Page Numbers */}
      {getPages(page, dynamicPage).map((item, index) => (
        <span
          key={index}
          onClick={() => typeof item === 'number' && pageHandler(item)}
          className={`px-3 py-1 rounded-md cursor-pointer ${
            item === page
              ? 'font-bold text-red-600 bg-red-100'
              : typeof item === 'number'
              ? 'text-black hover:bg-gray-200'
              : 'cursor-default'
          }`}
        >
          {item}
        </span>
      ))}

      {/* Next Button */}
      <button
        disabled={page === dynamicPage}
        className={`px-3 py-1 rounded-md text-white font-semibold ${
          page === dynamicPage
            ? 'bg-red-400 cursor-not-allowed'
            : 'bg-red-500 cursor-pointer hover:bg-red-600'
        }`}
        onClick={() => {
          if (page < dynamicPage) pageHandler(page + 1);
        }}
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;
