
import React, { useEffect, useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import {
  addDoc,
  collection,
  getDocs,
} from 'firebase/firestore';

import db from '../firebase/config';

function AddContact() {

  const [msg, setMessage] = useState('');
  const [group, setGroup] = useState([]);

  async function getGroups() {
    try {
      const querySnapshot = await getDocs(collection(db, "groups"));
      let arr = [];

      querySnapshot.forEach((doc) => {
        console.log(doc.id, doc.data());

        let info = {
          groupidvalue: doc.id,
          groupvalue: doc.data().name,
        };

        arr.push(info);
      });

      setGroup(arr);
    }
    catch (e) {
      console.log(e);
    }
  }

  useEffect(() => {
    getGroups();
  }, []);

  const formik = useFormik({
    initialValues: {
      groupId: '',
      contactName: '',
      contactMobile: '',
      contactEmail: '',
    },
    validationSchema: Yup.object({
      groupId: Yup.string()
        .required('Group Name Required'),
      contactName: Yup.string()
        .min(2, 'Must be 2 characters or more')
        .max(25, 'Must be 25 characters or less')
        .required('Group Name Required'),
      contactMobile: Yup.string()
        .required('Mobile Number Required')
        .matches(/^[0-9]{10}$/, 'Invalid mobile number'),
      contactEmail: Yup.string()
        .email('Invalid email address')
        .required('Email Required'),
    }),
    onSubmit: async (values) => {
      console.log(values);
      try {
        const docRef = await addDoc(collection(db, "contacts"), values);
        console.log("Contact added:", docRef.id);
        setMessage("Contact Added");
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
                    d="M12 4v16m8-8H4"
                  />
                </svg>

              </div>

              <div>
                <h1 className="text-2xl font-bold text-white">
                  Add Contact
                </h1>

                <p className="text-sm text-[#B5D4CB] mt-1">
                  Add a new contact to your group
                </p>
              </div>

            </div>

          </div>

     
          <div className="p-6 sm:p-8">

            <form onSubmit={formik.handleSubmit} className="flex flex-col gap-5">

              
              <div className="flex flex-col gap-2">

                <label htmlFor="groupId" className="text-sm font-semibold text-[#344C45]">
                  Select Group
                </label>

                <select
                  className={fieldClass}
                  id="groupId"
                  name="groupId"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.groupId}
                >
                  <option value="">Please Select Group</option>

                  {group && group.map(obj =>
                    <option key={obj.groupidvalue} value={obj.groupidvalue}>
                      {obj.groupvalue}
                    </option>
                  )}

                </select>

                {formik.touched.groupId && formik.errors.groupId ? (
                  <p className="text-xs font-medium text-red-500">
                    {formik.errors.groupId}
                  </p>
                ) : null}

              </div>

              
              <div className="flex flex-col gap-2">

                <label htmlFor="contactName" className="text-sm font-semibold text-[#344C45]">
                  Contact Name
                </label>

                <input
                  type="text"
                  placeholder="Enter contact name"
                  className={fieldClass}
                  id="contactName"
                  name="contactName"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.contactName}
                />

                {formik.touched.contactName && formik.errors.contactName ? (
                  <p className="text-xs font-medium text-red-500">
                    {formik.errors.contactName}
                  </p>
                ) : null}

              </div>

              
              <div className="flex flex-col gap-2">

                <label htmlFor="contactMobile" className="text-sm font-semibold text-[#344C45]">
                  Contact Number
                </label>

                <input
                  type="text"
                  placeholder="Enter 10-digit mobile number"
                  className={fieldClass}
                  id="contactMobile"
                  name="contactMobile"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.contactMobile}
                />

                {formik.touched.contactMobile && formik.errors.contactMobile ? (
                  <p className="text-xs font-medium text-red-500">
                    {formik.errors.contactMobile}
                  </p>
                ) : null}

              </div>

           
              <div className="flex flex-col gap-2">

                <label htmlFor="contactEmail" className="text-sm font-semibold text-[#344C45]">
                  Email Address
                </label>

                <input
                  type="text"
                  placeholder="Enter email address"
                  className={fieldClass}
                  id="contactEmail"
                  name="contactEmail"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.contactEmail}
                />

                {formik.touched.contactEmail && formik.errors.contactEmail ? (
                  <p className="text-xs font-medium text-red-500">
                    {formik.errors.contactEmail}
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
                Add Contact
              </button>

            </form>

          </div>

        </div>

      </div>

    </div>
  );
}

export default AddContact;
