// import React from 'react';
// import AllLibrary from './AllLibrary';
// import AllMessages from './AllMessages';
// import AllContacts from './AllContacts';
// import AllGroups from './AllGroups';
// import Sendsms from './Sendsms';
// // import HomeMessageForm from './HomeMessageForm';

// function Homepage() {
//   return (
//     <main className="dashboard-page">
//       <div className="dashboard-container">
//         <section className="dashboard-intro">
//           <div>
//             <p className="eyebrow">WORKSPACE OVERVIEW</p>
//             <h1>Welcome to <span>MsgFlow</span></h1>
//             <p className="intro-copy">Manage your messages, contacts, groups and libraries from one place.</p>
//           </div>
//           <div className="intro-chip">
//             <span className="status-dot" />
//             Workspace ready
//           </div>
//         </section>

//         <section className="dashboard-grid">
//           <div className="dashboard-column">
//             <AllLibrary />
//             <AllMessages />
//           </div>
//           <div className="dashboard-column dashboard-compose">
//             <Sendsms />
//           </div>
//           <div className="dashboard-column">
//             <AllGroups />
//             <AllContacts />
//           </div>
//         </section>
//         <footer className="app-footer">Made for simpler communication <span>•</span> MsgFlow</footer>
//       </div>
//     </main>
//   );
// }

// export default Homepage;


import React from 'react';
import AllLibrary from './AllLibrary';
import AllMessages from './AllMessages';
import AllContacts from './AllContacts';
import AllGroups from './AllGroups';
import Sendsms from './Sendsms';
// import HomeMessageForm from './HomeMessageForm';

function Homepage() {
  return (
    <main className="min-h-screen bg-[#F2F7F5] px-4 py-8 sm:px-6 lg:px-10">

      <div className="max-w-[1600px] mx-auto">

        
        <section className="flex flex-col md:flex-row md:items-center md:justify-between gap-5 mb-8">

          <div>
            <p className="text-xs font-bold tracking-[2px] text-[#159A83] mb-3">
              WORKSPACE OVERVIEW
            </p>

            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#263B39] tracking-tight">
              Welcome to <span className="text-[#159A83]">MsgMate</span>
            </h1>

            <p className="text-[#71827D] mt-3 text-sm sm:text-base">
              Manage your messages, contacts, groups and libraries from one place.
            </p>
          </div>

          <div className="inline-flex items-center gap-3 bg-white border border-[#DDEAE5] rounded-full px-5 py-3 shadow-sm w-fit">
            <span className="w-2.5 h-2.5 rounded-full bg-[#20B99A] shadow-[0_0_8px_#20B99A]" />
            <span className="text-sm font-semibold text-[#27675B]">
              Workspace ready
            </span>
          </div>

        </section>

        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">

         
          <div className="flex flex-col gap-6 min-w-0">
            <AllLibrary />
            <AllMessages />
          </div>

         
          <div className="flex flex-col gap-6 min-w-0">
            <Sendsms />
          </div>

         
          <div className="flex flex-col gap-6 min-w-0">
            <AllGroups />
            <AllContacts />
          </div>

        </section>

        
        <footer className="mt-12 pt-6 border-t border-[#DDEAE5] text-center text-sm text-[#82918C]">
          Connecting People, One Message at a Time
          <span className="text-[#159A83] mx-2 font-bold">•</span>
          <span className="font-semibold text-[#27675B]">MsgMate</span>
        </footer>

      </div>

    </main>
  );
}

export default Homepage;
