
import React, { useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import db from '../firebase/config';
import { addDoc, collection } from 'firebase/firestore';

function AddGroup() {

  const [msg, setMessage] = useState('');

  const formik = useFormik({
    initialValues: {
      name: '',
    },
    validationSchema: Yup.object({
      name: Yup.string()
        .min(2, 'Must be 2 characters or more')
        .max(25, 'Must be 25 characters or less')
        .required('Group Name Required'),
    }),
    onSubmit: async (values) => {
      try {
        const docRef = await addDoc(collection(db, "groups"), values);
        console.log("Group added:", docRef.id);
        setMessage("Group Added");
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
                    d="M17 20h5v-2a4 4 0 00-5.5-3.72M17 20H7m10 0v-2c0-.72-.15-1.4-.42-2M7 20H2v-2a4 4 0 015.5-3.72M7 20v-2c0-.72.15-1.4.42-2"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19 8v6m-3-3h6"
                  />
                </svg>

              </div>

              <div>
                <h1 className="text-2xl font-bold text-white">
                  Add Group
                </h1>

                <p className="text-sm text-[#B5D4CB] mt-1">
                  Create a new group for your contacts
                </p>
              </div>

            </div>

          </div>

          
          <div className="p-6 sm:p-8">

            <form
              onSubmit={formik.handleSubmit}
              className="flex flex-col gap-5"
            >

              <div className="flex flex-col gap-2">

                <label
                  htmlFor="name"
                  className="text-sm font-semibold text-[#344C45]"
                >
                  Group Name
                </label>

                <input
                  type="text"
                  placeholder="Enter group name"
                  className="w-full px-4 py-3.5 bg-[#F5F9F7] border border-[#DDEAE5] rounded-xl text-[#263B39] text-sm outline-none transition-all duration-200 placeholder:text-[#9AA9A3] focus:bg-white focus:border-[#159A83] focus:ring-4 focus:ring-[#159A83]/10"
                  id="name"
                  name="name"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.name}
                />

                {formik.touched.name && formik.errors.name ? (
                  <p className="text-xs font-medium text-red-500">
                    {formik.errors.name}
                  </p>
                ) : null}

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
                Add Group
              </button>

            </form>

          </div>

        </div>

      </div>

    </div>
  );
}

export default AddGroup;
