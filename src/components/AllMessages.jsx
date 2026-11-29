
import { collection, getDocs, query, where } from 'firebase/firestore';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import db from '../firebase/config';
import { transferMessage } from '../redux/slices/formSlice';

function AllMessages() {
  let dispatch = useDispatch();
  let storeLibId = useSelector(state => state.libGroup.libid);
  const [message, setMessage] = useState([]);

  async function getLibraries() {
    try {
      if (storeLibId != '') {
        const q = query(
          collection(db, "messages"),
          where("libraryId", "==", storeLibId)
        );

        const querySnapshot = await getDocs(q);
        const results = [];

        querySnapshot.forEach((doc) => {
          results.push({ id: doc.id, ...doc.data() });
        });

        console.log("Matching documents:", results);
        setMessage(results);
      }
    }
    catch (error) {
      console.error("Error fetching documents:", error);
    };
  }

  useEffect(() => {
    getLibraries();
  }, [storeLibId]);

  function myfunc(text) {
    dispatch(transferMessage(text));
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
                  d="M8 10h8M8 14h5m-9 7l2.5-2H19a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v14l1-1z"
                />
              </svg>

            </div>

            <div>
              <h1 className="text-xl font-bold text-[#263B39]">
                All Messages
              </h1>
            </div>

          </div>

          <span className="bg-[#E5F5EF] text-[#159A83] text-xs font-bold px-3 py-1.5 rounded-full">
            {message.length}
          </span>

        </div>

       
        <ul className="flex flex-col gap-3">

          {
            message && message.map(obj =>
              <li
                key={obj.id}
                onClick={() => { myfunc(obj.MessageContent) }}
                className="group flex items-start gap-3 bg-[#F5F9F7] border border-[#E2ECE7] rounded-xl px-4 py-4 cursor-pointer transition-all duration-300 hover:bg-[#E5F5EF] hover:border-[#159A83] hover:shadow-sm"
              >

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
                      d="M7 8h10M7 12h10M7 16h6M5 3h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2z"
                    />
                  </svg>

                </div>

                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-[#344C45] leading-6 break-words group-hover:text-[#117C6B]">
                    {obj.MessageContent}
                  </p>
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

export default AllMessages;
