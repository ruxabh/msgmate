
import React, { useEffect, useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import db from '../firebase/config';
import { addDoc, collection, getDocs } from 'firebase/firestore';

function AddMessage() {
  const [msg, setMessage] = useState('');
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

      setLibrary(arr);
    }
    catch (e) {
      console.log(e);
    }
  }

  useEffect(() => {
    getLibraries();
  }, []);

  const formik = useFormik({
    initialValues: {
      libraryId: '',
      MessageContent: '',
    },
    validationSchema: Yup.object({
      libraryId: Yup.string()
        .required('Group Name Required'),
      MessageContent: Yup.string()
        .min(2, 'Must be 2 characters or more')
        .max(150, 'Must be 150 characters or less')
        .required('Message Required'),
    }),
    onSubmit: async (values) => {
      try {
        const docRef = await addDoc(collection(db, "messages"), values);
        console.log("Message added:", docRef.id);
        setMessage("Message Added");
      }
      catch (e) {
        console.log(e);
      }

    },
  });

  const fieldClass = "w-full px-4 py-3.5 bg-[#F5F9F7] border border-[#DDEAE5] rounded-xl text-[#263B39] text-sm outline-none transition-all duration-200 placeholder:text-[#9AA9A3] focus:bg-white focus:border-[#159A83] focus:ring-4 focus:ring-[#159A83]/10";

  return (
    <div className="min-h-screen bg-[#F2F7F5] px-4 py-10 sm:px-6 lg:px-8">

      <div className="max-w-2xl mx-auto">

        <div className="bg-white rounded-2xl border border-[#E2ECE7] shadow-sm overflow-hidden">

          {/* Header */}
          <div className="bg-[#123C3A] px-6 py-7 sm:px-8">

            <div className="flex items-center gap-4">

              <div className="w-12 h-12 rounded-xl bg-[#159A83] flex items-center justify-center text-white">

                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-7 h-7"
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
                <h1 className="text-2xl font-bold text-white">
                  Add Message
                </h1>

                <p className="text-sm text-[#B5D4CB] mt-1">
                  Create and save a message to your library
                </p>
              </div>

            </div>

          </div>

         
          <div className="p-6 sm:p-8">

            <form onSubmit={formik.handleSubmit} className="flex flex-col gap-5">

              
              <div className="flex flex-col gap-2">

                <label
                  htmlFor="libraryId"
                  className="text-sm font-semibold text-[#344C45]"
                >
                  Select Library
                </label>

                <select
                  className={fieldClass}
                  id="libraryId"
                  name="libraryId"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.libraryId}
                >
                  <option value="">Please Select Library</option>

                  {library && library.map(obj =>
                    <option
                      key={obj.librariesidvalue}
                      value={obj.librariesidvalue}
                    >
                      {obj.librariesvalue}
                    </option>
                  )}

                </select>

                {formik.touched.libraryId && formik.errors.libraryId ? (
                  <p className="text-xs font-medium text-red-500">
                    {formik.errors.libraryId}
                  </p>
                ) : null}

              </div>

              
              <div className="flex flex-col gap-2">

                <label
                  htmlFor="MessageContent"
                  className="text-sm font-semibold text-[#344C45]"
                >
                  Your Message
                </label>

                <textarea
                  type="text"
                  placeholder="Type your message here..."
                  rows={6}
                  className={`${fieldClass} resize-y min-h-[160px]`}
                  id="MessageContent"
                  name="MessageContent"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.MessageContent}
                />

                <div className="flex justify-between items-center gap-2">
                  {formik.touched.MessageContent && formik.errors.MessageContent ? (
                    <p className="text-xs font-medium text-red-500">
                      {formik.errors.MessageContent}
                    </p>
                  ) : (
                    <span className="text-xs text-[#94A39D]">
                      Write your message in 150 characters or less.
                    </span>
                  )}

                  <span className="text-xs font-semibold text-[#159A83] whitespace-nowrap">
                    {formik.values.MessageContent.length}/150
                  </span>
                </div>

              </div>

             
              {msg !== "" && (
                <div className="bg-[#E5F5EF] border border-[#C8E9DC] text-[#27675B] px-4 py-3 rounded-xl text-sm font-semibold">
                  {msg}
                </div>
              )}

             
              <button
                type="submit"
                className="w-full bg-[#159A83] hover:bg-[#117C6B] text-white font-semibold py-4 px-5 rounded-xl shadow-md shadow-emerald-900/10 transition-all duration-300 hover:shadow-lg active:scale-[0.98]"
              >
                Add Message
              </button>

            </form>

          </div>

        </div>

      </div>

    </div>
  );
}

export default AddMessage;
