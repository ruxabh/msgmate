
import React, { useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import db from '../firebase/config';
import { addDoc, collection } from 'firebase/firestore';

function AddLibrary() {

  const [msg, setMessage] = useState('');

  const formik = useFormik({
    initialValues: {
      LibraryName: '',
    },
    validationSchema: Yup.object({
      LibraryName: Yup.string()
        .min(2, 'Must be 2 characters or more')
        .max(25, 'Must be 25 characters or less')
        .required('Library Name Required'),
    }),
    onSubmit: async (values) => {
      try {
        const docRef = await addDoc(collection(db, "libraries"), values);
        console.log("Library added:", docRef.id);
        setMessage("Library Added");
      }
      catch (e) {
        console.log(e);
      }

    },
  });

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
                    d="M4 19.5A2.5 2.5 0 016.5 17H20M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"
                  />
                </svg>

              </div>

              <div>
                <h1 className="text-2xl font-bold text-white">
                  Add Library
                </h1>

                <p className="text-sm text-[#B5D4CB] mt-1">
                  Create a new library to organize your messages
                </p>
              </div>

            </div>

          </div>

          {/* Form */}
          <div className="p-6 sm:p-8">

            <form
              onSubmit={formik.handleSubmit}
              className="flex flex-col gap-5"
            >

              <div className="flex flex-col gap-2">

                <label
                  htmlFor="LibraryName"
                  className="text-sm font-semibold text-[#344C45]"
                >
                  Library Name
                </label>

                <input
                  type="text"
                  placeholder="Enter library name"
                  className="w-full px-4 py-3.5 bg-[#F5F9F7] border border-[#DDEAE5] rounded-xl text-[#263B39] text-sm outline-none transition-all duration-200 placeholder:text-[#9AA9A3] focus:bg-white focus:border-[#159A83] focus:ring-4 focus:ring-[#159A83]/10"
                  id="LibraryName"
                  name="LibraryName"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.LibraryName}
                />

                {formik.touched.LibraryName && formik.errors.LibraryName ? (
                  <p className="text-xs font-medium text-red-500">
                    {formik.errors.LibraryName}
                  </p>
                ) : null}

              </div>

              {/* Success Message */}
              {msg !== "" && (
                <div className="bg-[#E5F5EF] border border-[#C8E9DC] text-[#27675B] px-4 py-3 rounded-xl text-sm font-semibold">
                  {msg}
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-[#159A83] hover:bg-[#117C6B] text-white font-semibold py-4 px-5 rounded-xl shadow-md shadow-emerald-900/10 transition-all duration-300 hover:shadow-lg active:scale-[0.98]"
              >
                Add Library
              </button>

            </form>

          </div>

        </div>

      </div>

    </div>
  );
}

export default AddLibrary;
