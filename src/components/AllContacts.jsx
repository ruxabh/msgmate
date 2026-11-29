
import { collection, getDocs, query, where } from 'firebase/firestore';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import db from '../firebase/config';
import { transferuserInfo } from '../redux/slices/formSlice';

function AllContacts() {
  let dispatch = useDispatch();
  let storeValue = useSelector(state => state.libGroup.groupid);
  const [contact, setContact] = useState([]);

  async function getLibraries() {
    try {
      if (storeValue != '') {
        const q = query(
          collection(db, "contacts"),
          where("groupId", "==", storeValue)
        );

        const querySnapshot = await getDocs(q);
        const results = [];

        querySnapshot.forEach((doc) => {
          results.push({ id: doc.id, ...doc.data() });
        });

        console.log("Matching documents:", results);
        setContact(results);
      }
    }
    catch (error) {
      console.error("Error fetching documents:", error);
    };
  }

  useEffect(() => {
    getLibraries();
  }, [storeValue]);

  function myfunc(name, mobile, email) {
    dispatch(transferuserInfo({ name, mobile, email }));
  }

  return (
    <>
      <div className="bg-white rounded-2xl border border-[#E2ECE7] shadow-sm p-5 sm:p-6">

        {/* Heading */}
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
                  d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2m16-13a4 4 0 11-8 0 4 4 0 018 0zm6 13v-2a4 4 0 00-3-3.87M18 3.13a4 4 0 010 7.75"
                />
              </svg>

            </div>

            <div>
              <h1 className="text-xl font-bold text-[#263B39]">
                All Contacts
              </h1>
            </div>

          </div>

          <span className="bg-[#E5F5EF] text-[#159A83] text-xs font-bold px-3 py-1.5 rounded-full">
            {contact.length}
          </span>

        </div>

        
        <ul className="flex flex-col gap-3">

          {
            contact && contact.map(obj =>
              <li
                key={obj.id}
                onClick={() => {
                  myfunc(
                    obj.contactName,
                    obj.contactMobile,
                    obj.contactEmail
                  )
                }}
                className="group flex items-center justify-between gap-3 bg-[#F5F9F7] border border-[#E2ECE7] rounded-xl px-4 py-4 cursor-pointer transition-all duration-300 hover:bg-[#E5F5EF] hover:border-[#159A83] hover:shadow-sm"
              >

                <div className="flex items-center gap-3 min-w-0">

                  <div className="w-10 h-10 shrink-0 bg-white rounded-full flex items-center justify-center text-[#159A83] border border-[#DDEAE5] group-hover:bg-[#159A83] group-hover:text-white transition-colors duration-300">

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
                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM5 21a7 7 0 0114 0"
                      />
                    </svg>

                  </div>

                  <span className="text-sm font-semibold text-[#344C45] truncate group-hover:text-[#117C6B]">
                    {obj.contactName}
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

export default AllContacts;
