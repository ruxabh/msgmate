
import { collection, getDocs } from 'firebase/firestore';
import React, { useEffect } from 'react';
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import db from '../firebase/config';
import { transferLibId } from '../redux/slices/libGroupSlice';

function AllLibrary() {

  let dispatch = useDispatch();
  const [library, setLibrary] = useState([]);

  async function getLibraries() {
    try {
      const querySnapshot = await getDocs(collection(db, "libraries"));
      let arr = [];

      querySnapshot.forEach((doc) => {
        console.log(doc.id, doc.data());

        let info = {
          librariesidvalue: doc.id,
          librariesvalue: doc.data().LibraryName,
        };

        arr.push(info);
      });

      console.log(arr);
      setLibrary(arr);
    }
    catch (e) {
      console.log(e);
    }
  }

  useEffect(() => {
    getLibraries();
  }, []);

  function myfunc(id) {
    console.log(id);
    dispatch(transferLibId(id));
  }

  return (
    <>
      <div className="bg-white rounded-2xl border border-[#E2ECE7] shadow-sm p-5 sm:p-6">

        <div className="flex items-center justify-between mb-6">

          <div className="flex items-center gap-3">

            <div className="w-11 h-11 bg-[#E5F5EF] rounded-xl flex items-center justify-center">

              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-6 h-6 text-[#159A83]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.8}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 19.5A2.5 2.5 0 016.5 17H20M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"
                />
              </svg>

            </div>

            <div>
              <h1 className="text-xl font-bold text-[#263B39]">
                All Library
              </h1>
            </div>

          </div>

          <span className="bg-[#E5F5EF] text-[#159A83] text-xs font-bold px-3 py-1.5 rounded-full">
            {library.length}
          </span>

        </div>

        
        <ul className="flex flex-col gap-3">

          {
            library && library.map(obj =>
              <li
                key={obj.librariesidvalue}
                onClick={() => { myfunc(obj.librariesidvalue) }}
                className="group flex items-center justify-between gap-3 bg-[#F5F9F7] border border-[#E2ECE7] rounded-xl px-4 py-4 cursor-pointer transition-all duration-300 hover:bg-[#E5F5EF] hover:border-[#159A83] hover:shadow-sm"
              >

                <div className="flex items-center gap-3 min-w-0">

                  <div className="w-9 h-9 shrink-0 bg-white rounded-lg flex items-center justify-center text-[#159A83] border border-[#DDEAE5] group-hover:bg-[#159A83] group-hover:text-white transition-colors duration-300">

                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-5 h-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={1.8}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M3 7a2 2 0 012-2h5l2 2h7a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2V7z"
                      />
                    </svg>

                  </div>

                  <span className="text-sm font-semibold text-[#344C45] truncate group-hover:text-[#117C6B]">
                    {obj.librariesvalue}
                  </span>

                </div>

                <span className="text-[#94A39D] group-hover:text-[#159A83] group-hover:translate-x-1 transition-all duration-300">
                  →
                </span>

              </li>
            )
          }

        </ul>

      </div>
    </>
  );
}

export default AllLibrary;
